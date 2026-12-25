import { resolveColorStops } from "./dither-colors.js";
import { loadMedia } from "./dither-media.js";
import type { Layer } from "./dither-patterns.js";
import { createDitherRenderer, type Frame } from "./dither-renderer.js";
import { acquireHub, copyTarget, hubTarget, releaseHub, type Member } from "./webgl-hub.js";

const POINTER_EASE = 6;

export type DitherStatus = "pending" | "ready" | "dots" | "blank";

interface DitherOptions {
	stops: readonly string[];
	matrix: Frame["matrix"];
	dotSize: number;
	intensity: number;
	speed: number;
	fps: number;
	interactive: boolean;
}

interface DitherConfig {
	layer: Layer;
	options: DitherOptions;
}

function ease(from: number, to: number, rate: number, dt: number) {
	return from + (to - from) * (1 - Math.exp(-rate * dt));
}

export function createDitherController(
	root: HTMLDivElement,
	setStatus: (status: DitherStatus) => void
) {
	const playback = { time: 0, shown: false };
	let config: DitherConfig | null = null;
	let session: ReturnType<typeof startDither> = null;
	let near = false;

	const restart = () => {
		session?.dispose();
		const current = config;
		session =
			near && current
				? startDither(root, current.layer, current.options, playback, setStatus, restart)
				: null;
	};

	const observer = new IntersectionObserver(
		(entries) => {
			const visible = entries.at(-1)?.isIntersecting ?? false;
			if (near === visible) return;
			near = visible;
			restart();
		},
		{ rootMargin: "100px" }
	);
	observer.observe(root);

	return {
		update(layer: Layer, options: DitherOptions) {
			const sourceChanged = config?.layer !== layer;
			config = { layer, options };
			if (sourceChanged) restart();
			else session?.update(options);
		},
		dispose() {
			observer.disconnect();
			session?.dispose();
		},
	};
}

function startDither(
	root: HTMLDivElement,
	layer: Layer,
	options: DitherOptions,
	playback: { time: number; shown: boolean },
	setStatus: (status: DitherStatus) => void,
	restart: () => void
) {
	const hub = acquireHub();
	const target = hub && (hub.refs === 1 ? hubTarget(hub) : copyTarget());
	if (!hub || !target) {
		if (hub) releaseHub(hub, null);
		setStatus("dots");
		return null;
	}
	target.canvas.className = "dither-canvas";
	const renderer = createDitherRenderer(hub, target, layer);
	setStatus(playback.shown ? "ready" : "pending");
	// A field that comes back into view skips the fade-in.
	if (playback.shown) target.canvas.dataset.ready = "";
	else target.canvas.removeAttribute("data-ready");
	root.appendChild(target.canvas);

	const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
	const pointer = {
		x: 0,
		y: 0,
		clientX: 0,
		clientY: 0,
		on: false,
		hover: 0,
	};
	const frameData: Frame = {
		stops: [],
		intensity: options.intensity,
		matrix: options.matrix,
		time: 0,
		pointer: [0, 0, 0],
	};
	let previous = 0;
	let frame = 0;
	let retry = 0;
	let cssWidth = 0;
	let cssHeight = 0;
	let glowing = false;
	let ready = !layer.media;
	let stopped = false;
	let presented = false;

	const resolve = () => resolveColorStops(root, options.stops, layer.palette);

	const draw = () => {
		if (!ready || !cssHeight || stopped) return;
		frameData.intensity = options.intensity;
		frameData.matrix = options.matrix;
		frameData.time = layer.start + playback.time;
		frameData.pointer = [pointer.x / cssWidth, pointer.y / cssHeight, pointer.hover];
		const result = renderer.draw(frameData);
		if (result === "ok") {
			target.canvas.dataset.ready = "";
			if (!presented) setStatus("ready");
			playback.shown = true;
			presented = true;
		} else if (result === "media-error") {
			fallBack();
		} else if (result === "failed") {
			stopped = true;
			target.canvas.removeAttribute("data-ready");
			sync();
			setStatus("blank");
		} else if (!retry && !presented) {
			// Still compiling, or the media is not ready. Retry until the first
			// frame lands, even when the loop has nothing to redraw.
			retry = requestAnimationFrame(() => {
				retry = 0;
				if (!presented) draw();
			});
		}
	};

	const fallBack = () => {
		stopped = true;
		target.canvas.removeAttribute("data-ready");
		sync();
		setStatus("dots");
	};

	const paint = () => {
		frameData.stops = resolve();
		draw();
	};
	// Theme changes can arrive in bursts; resolve the colours once a frame.
	let paintFrame = 0;
	const schedulePaint = () => {
		cancelAnimationFrame(paintFrame);
		paintFrame = requestAnimationFrame(paint);
	};

	// One dot is a whole number of device pixels, so dots stay crisp
	// squares on any screen. The canvas may overhang the root by under a
	// dot; the root clips it. Layout size, so transforms on a parent (an
	// entrance animation, say) do not shrink the grid.
	const resize = () => {
		const width = root.clientWidth;
		const height = root.clientHeight;
		if (!width || !height || stopped) return;
		const dpr = window.devicePixelRatio || 1;
		const { dotSize } = options;
		const devicePerDot = Math.max(
			1,
			Math.round(dotSize * dpr),
			Math.ceil((Math.max(width, height) * dpr) / hub.maxDots)
		);
		const cssPerDot = devicePerDot / dpr;
		const dotsX = Math.ceil((width * dpr) / devicePerDot);
		const dotsY = Math.ceil((height * dpr) / devicePerDot);
		cssWidth = dotsX * cssPerDot;
		cssHeight = dotsY * cssPerDot;
		const { canvas } = target;
		canvas.width = dotsX;
		canvas.height = dotsY;
		canvas.style.width = `${cssWidth}px`;
		canvas.style.height = `${cssHeight}px`;
		renderer.resize(dotsX, dotsY, cssWidth, cssHeight);
		draw();
	};

	// Animate only while the tab is visible and motion is allowed.
	// Otherwise hold the last frame.
	const isAnimated = () => Boolean(video) || (!layer.media && options.speed !== 0);
	const sync = () => {
		const running =
			ready &&
			!stopped &&
			!document.hidden &&
			!reducedMotion.matches &&
			(isAnimated() || options.interactive || glowing);
		if (running && !frame) {
			previous = 0;
			frame = requestAnimationFrame(tick);
			video?.play().catch(() => {});
		} else if (!running && frame) {
			cancelAnimationFrame(frame);
			frame = 0;
			video?.pause();
		}
	};

	const tick = (now: number) => {
		frame = requestAnimationFrame(tick);
		const { speed, fps, interactive } = options;
		if (previous && now - previous < 1000 / Math.max(fps, 1) - 2) return;
		// Real time since the last drawn frame, so a low fps keeps the same
		// speed. The clock restarts on resume, and a stalled main thread
		// cannot jump the field by more than 2 s.
		const dt = previous ? Math.min((now - previous) / 1000, 2) : 0;
		previous = now;
		playback.time += dt * speed;

		let inside = false;
		if (interactive && pointer.on) {
			const box = root.getBoundingClientRect();
			const left = box.left + root.clientLeft;
			const top = box.top + root.clientTop;
			inside =
				pointer.clientX >= box.left &&
				pointer.clientX <= box.right &&
				pointer.clientY >= box.top &&
				pointer.clientY <= box.bottom;
			const x = pointer.clientX - left;
			const y = top + cssHeight - pointer.clientY;
			// Away from the field the glow is off, so the spot can jump to the
			// pointer and meet it when it arrives.
			const track = inside || pointer.hover > 0.002;
			pointer.x = track ? ease(pointer.x, x, POINTER_EASE, dt) : x;
			pointer.y = track ? ease(pointer.y, y, POINTER_EASE, dt) : y;
		}
		const fading = pointer.hover > 0.002;
		pointer.hover = ease(pointer.hover, inside ? 1 : 0, 4, dt);
		if (!inside && !fading) pointer.hover = 0;
		// A still image or a held frame only redraws while the glow moves.
		const moving = inside || fading || glowing;
		glowing = inside || fading;
		if (isAnimated() || moving) draw();
		if (!glowing && !interactive && !isAnimated()) sync();
	};

	const media = layer.media
		? loadMedia(
				layer.media,
				(source) => {
					renderer.setMedia?.(source);
					ready = true;
					draw();
					sync();
				},
				fallBack
			)
		: null;
	const video = media?.video;

	const onPointer = (event: PointerEvent) => {
		// A finger only counts while it is down. Hover events from a lifted
		// finger would leave the glow stuck where it last tapped.
		if (event.pointerType === "touch" && event.buttons === 0) return;
		if (!pointer.on) {
			const box = root.getBoundingClientRect();
			pointer.x = event.clientX - box.left - root.clientLeft;
			pointer.y = box.top + root.clientTop + cssHeight - event.clientY;
		}
		pointer.clientX = event.clientX;
		pointer.clientY = event.clientY;
		pointer.on = true;
	};
	const onLeave = () => {
		pointer.on = false;
	};
	// Lifting the finger, or the browser taking over the touch to scroll,
	// fades the glow out. The listeners are passive, so scrolling is never
	// blocked.
	const onTouchEnd = (event: PointerEvent) => {
		if (event.pointerType === "touch") pointer.on = false;
	};

	// A move to a screen with another pixel ratio changes the dot size
	// without resizing the element.
	let ratioQuery: MediaQueryList | null = null;
	const watchRatio = () => {
		ratioQuery?.removeEventListener("change", onRatio);
		ratioQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
		ratioQuery.addEventListener("change", onRatio);
	};
	const onRatio = () => {
		resize();
		watchRatio();
	};

	// A lost context shows the CSS dots until the browser gives it back.
	const onHub = (event: "lost" | "restored") => {
		if (event === "restored") restart();
		else fallBack();
	};
	hub.listeners.add(onHub);

	// The hub canvas changes hands as fields come and go. One field shows it
	// directly. Two or more each copy their rectangle into a canvas of their own.
	const member: Member = {
		detach: () => {
			hub.owner = null;
			const own = copyTarget();
			if (!own) {
				fallBack();
				return;
			}
			const { canvas } = target;
			own.canvas.className = canvas.className;
			own.canvas.style.cssText = canvas.style.cssText;
			own.canvas.width = canvas.width;
			own.canvas.height = canvas.height;
			if (canvas.dataset.ready !== undefined) own.canvas.dataset.ready = "";
			canvas.replaceWith(own.canvas);
			target.canvas = own.canvas;
			target.ctx = own.ctx;
			draw();
		},
		attach: () => {
			if (stopped || !target.ctx) return;
			const copy = target.canvas;
			const { canvas } = hub;
			canvas.className = copy.className;
			if (copy.dataset.ready !== undefined) canvas.dataset.ready = "";
			else canvas.removeAttribute("data-ready");
			copy.replaceWith(canvas);
			target.canvas = canvas;
			target.ctx = null;
			hub.owner = member;
			resize();
		},
	};
	hub.members.add(member);
	if (!target.ctx) hub.owner = member;

	const resizeObserver = new ResizeObserver(resize);
	// Theme switches usually toggle a class or attribute on <html>.
	const themeObserver = new MutationObserver(schedulePaint);
	const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

	frameData.stops = resolve();
	resize();
	sync();
	watchRatio();
	resizeObserver.observe(root);
	themeObserver.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["class", "data-theme"],
	});
	// The root's own class or style can change `currentColor` or a CSS
	// variable in the colours, for example text-red-500 to text-blue-500.
	themeObserver.observe(root, {
		attributes: true,
		attributeFilter: ["class", "style"],
	});
	darkQuery.addEventListener("change", schedulePaint);
	reducedMotion.addEventListener("change", sync);
	document.addEventListener("visibilitychange", sync);
	window.addEventListener("pointerdown", onPointer, { passive: true });
	window.addEventListener("pointermove", onPointer, { passive: true });
	window.addEventListener("pointerup", onTouchEnd, { passive: true });
	window.addEventListener("pointercancel", onTouchEnd, { passive: true });
	document.documentElement.addEventListener("pointerleave", onLeave);

	return {
		update(next: DitherOptions) {
			const previous = options;
			options = next;
			const colorsChanged = next.stops !== previous.stops;
			if (colorsChanged) frameData.stops = resolve();

			if (next.dotSize !== previous.dotSize) {
				resize();
			} else if (
				colorsChanged ||
				next.matrix !== previous.matrix ||
				next.intensity !== previous.intensity
			) {
				draw();
			}
			sync();
		},
		dispose() {
			cancelAnimationFrame(frame);
			cancelAnimationFrame(retry);
			cancelAnimationFrame(paintFrame);
			resizeObserver.disconnect();
			themeObserver.disconnect();
			ratioQuery?.removeEventListener("change", onRatio);
			darkQuery.removeEventListener("change", schedulePaint);
			reducedMotion.removeEventListener("change", sync);
			document.removeEventListener("visibilitychange", sync);
			window.removeEventListener("pointerdown", onPointer);
			window.removeEventListener("pointermove", onPointer);
			window.removeEventListener("pointerup", onTouchEnd);
			window.removeEventListener("pointercancel", onTouchEnd);
			document.documentElement.removeEventListener("pointerleave", onLeave);
			hub.listeners.delete(onHub);
			media?.dispose();
			renderer.dispose?.();
			if (hub.owner === member) hub.owner = null;
			target.canvas.remove();
			releaseHub(hub, member);
		},
	};
}

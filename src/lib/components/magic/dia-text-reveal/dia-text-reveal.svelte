<script lang="ts">
	import { cn } from "#lib/utils.js";
	import { untrack } from "svelte";
	import type { ClassValue, HTMLAttributes } from "svelte/elements";

	const DEFAULT_COLORS = ["#c679c4", "#fa3d1d", "#ffb005", "#e1e1fe", "#0358f7"];

	type DiaTextRevealProps = Omit<
		HTMLAttributes<HTMLSpanElement>,
		"children" | "style" | "color"
	> & {
		text: string | string[];
		colors?: string[];
		textColor?: string;
		duration?: number;
		delay?: number;
		repeat?: boolean;
		repeatDelay?: number;
		triggerOnView?: boolean;
		once?: boolean;
		class?: ClassValue;
		style?: string;
		fixedWidth?: boolean;
	};

	function buildGradient(colors: string[], textColor: string) {
		if (colors.length === 0) {
			return `linear-gradient(90deg, ${textColor}, ${textColor})`;
		}

		const stops = colors.map((color, index) => {
			const pct = colors.length === 1 ? 50 : 40 + (index / (colors.length - 1)) * 20;
			return `${color} ${pct.toFixed(2)}%`;
		});

		return `linear-gradient(90deg, ${textColor} 0%, ${textColor} 33.33%, ${stops.join(", ")}, transparent 66.67%, transparent 100%)`;
	}

	function measureWidths(element: HTMLElement, texts: string[]) {
		const ghost = element.cloneNode() as HTMLElement;

		Object.assign(ghost.style, {
			position: "absolute",
			visibility: "hidden",
			pointerEvents: "none",
			width: "auto",
			whiteSpace: "nowrap",
			transition: "none",
			animation: "none",
		});

		element.parentElement?.appendChild(ghost);

		const widths = texts.map((text) => {
			ghost.textContent = text;
			return ghost.getBoundingClientRect().width;
		});

		ghost.remove();
		return widths;
	}

	let {
		text,
		colors = DEFAULT_COLORS,
		textColor = "var(--foreground)",
		duration = 1.5,
		delay = 0,
		repeat = false,
		repeatDelay = 0.5,
		triggerOnView = true,
		once = true,
		class: className,
		style: styleProp = "",
		fixedWidth = false,
		...props
	}: DiaTextRevealProps = $props();

	let spanRef = $state<HTMLSpanElement | null>(null);
	let activeIndex = $state(0);
	let measuredWidths = $state<number[]>([]);
	let inView = $state(false);
	let prefersReducedMotion = $state(false);

	let hasPlayed = false;
	let previousTextKey = "";
	let timerRef: ReturnType<typeof setTimeout> | undefined;

	const texts = $derived(Array.isArray(text) ? text : [text]);
	const textKey = $derived(texts.join("\0"));
	const isMulti = $derived(texts.length > 1);

	const fixedW = $derived(
		isMulti && fixedWidth && measuredWidths.length > 0 ? Math.max(...measuredWidths) : undefined
	);

	const animatedW = $derived(
		isMulti && !fixedWidth && measuredWidths[activeIndex] != null
			? measuredWidths[activeIndex]
			: undefined
	);

	const rootStyle = $derived.by(() => {
		const styles = [
			"color: transparent",
			"-webkit-text-fill-color: transparent",
			`background-image: ${buildGradient(colors, textColor)}`,
			"background-clip: text",
			"-webkit-background-clip: text",
			"background-size: 300% 100%",
			`background-position: ${prefersReducedMotion ? "0 0" : "100% 0"}`,
			`--chroma-duration: ${duration}s`,
			`--chroma-delay: ${delay}s`,
		];

		if (isMulti) {
			styles.push(
				"display: inline-block",
				"overflow: hidden",
				"white-space: nowrap",
				"vertical-align: bottom"
			);
		}

		const width = fixedW ?? animatedW;
		if (width != null) {
			styles.push(`width: ${width}px`);
		}

		if (animatedW != null) {
			styles.push("transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1)");
		}

		if (styleProp) {
			styles.push(styleProp);
		}

		return `${styles.join("; ")};`;
	});

	function clearCycle() {
		clearTimeout(timerRef);
		timerRef = undefined;
	}

	function restartAnimation() {
		const element = spanRef;
		if (!element) {
			return;
		}

		element.style.animation = "none";
		void element.offsetWidth;
		element.style.animation = "";
	}

	function play() {
		if (
			!spanRef ||
			prefersReducedMotion ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			return;
		}

		clearCycle();
		restartAnimation();
	}

	function handleAnimationEnd(event: AnimationEvent) {
		if (event.target !== spanRef || !repeat || texts.length === 0) {
			return;
		}

		timerRef = setTimeout(() => {
			activeIndex = (activeIndex + 1) % texts.length;
			play();
		}, repeatDelay * 1000);
	}

	$effect(() => {
		const media = window.matchMedia("(prefers-reduced-motion: reduce)");
		const update = () => {
			prefersReducedMotion = media.matches;
		};

		update();
		media.addEventListener("change", update);
		return () => media.removeEventListener("change", update);
	});

	$effect(() => {
		const element = spanRef;
		if (!triggerOnView) {
			untrack(() => {
				inView = true;
			});
			return;
		}

		if (!element) {
			return;
		}

		untrack(() => {
			inView = false;
		});

		const observer = new IntersectionObserver(
			(entries) => {
				const entry = entries[0];
				if (!entry) {
					return;
				}

				inView = entry.isIntersecting;
				if (entry.isIntersecting && once) {
					observer.disconnect();
				}
			},
			{ threshold: 0.1 }
		);

		observer.observe(element);
		return () => observer.disconnect();
	});

	$effect(() => {
		if (textKey === previousTextKey) {
			return;
		}

		untrack(() => {
			previousTextKey = textKey;
			activeIndex = 0;
			hasPlayed = false;
			clearCycle();
		});
	});

	$effect(() => {
		const element = spanRef;
		const shouldMeasure = isMulti;
		const visible = inView;
		textKey;

		if (!element || !shouldMeasure || !visible) {
			untrack(() => {
				measuredWidths = [];
			});
			return;
		}

		untrack(() => {
			const widths = measureWidths(element, texts);
			measuredWidths = widths.every((width) => width > 0) ? widths : [];
		});
	});

	$effect(() => {
		const reducedMotion = prefersReducedMotion;
		const visible = inView;
		const playOnce = once;
		textKey;

		if (reducedMotion) {
			untrack(() => {
				clearCycle();
			});
			return;
		}

		if (!visible) {
			untrack(() => {
				if (!playOnce) {
					hasPlayed = false;
				}
				clearCycle();
			});
			return;
		}

		const alreadyPlayed = untrack(() => hasPlayed);

		if (playOnce && alreadyPlayed) {
			return;
		}

		untrack(() => {
			hasPlayed = true;
			play();
		});

		return clearCycle;
	});
</script>

<span
	bind:this={spanRef}
	class={cn("chroma align-bottom leading-[100%] text-inherit", className)}
	class:playing={inView && !prefersReducedMotion}
	style={rootStyle}
	onanimationend={handleAnimationEnd}
	{...props}
>
	{texts[activeIndex]}
</span>

<style>
	.chroma {
		animation: chroma-sweep var(--chroma-duration, 1.5s) ease-in-out var(--chroma-delay, 0s)
			both;
		animation-play-state: paused;
		will-change: background-position, filter;
	}

	.chroma.playing {
		animation-play-state: running;
	}

	@keyframes chroma-sweep {
		from {
			background-position: 100% 0;
			filter: blur(1px);
		}
		to {
			background-position: 0 0;
			filter: blur(0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.chroma {
			animation: none;
			background-position: 0 0 !important;
			filter: none;
		}
	}
</style>

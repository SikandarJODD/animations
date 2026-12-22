<script lang="ts">
	import { cn } from "#lib/utils.js";
	import { useInView, useReducedMotion } from "motion-sv";
	import { tick, untrack } from "svelte";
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
	let playing = $state(false);

	let hasPlayed = false;
	let previousTextKey = "";
	let timerRef: ReturnType<typeof setTimeout> | undefined;

	const prefersReducedMotion = useReducedMotion();
	const view = useInView(
		() => (triggerOnView ? spanRef : null),
		() => ({ once, amount: 0.1 })
	);

	const texts = $derived(Array.isArray(text) ? text : [text]);
	const textKey = $derived(texts.join("\0"));
	const isMulti = $derived(texts.length > 1);
	const inView = $derived(triggerOnView ? view.current : true);

	const fixedW = $derived(
		isMulti && fixedWidth && measuredWidths.length > 0 ? Math.max(...measuredWidths) : undefined
	);

	const animatedW = $derived(
		isMulti && !fixedWidth && measuredWidths[activeIndex] != null
			? measuredWidths[activeIndex]
			: undefined
	);

	const gradient = $derived(buildGradient(colors, textColor));
	const width = $derived(fixedW ?? animatedW);
	const widthValue = $derived(width != null ? `${width}px` : "auto");

	function clearCycle() {
		clearTimeout(timerRef);
		timerRef = undefined;
	}

	async function play() {
		if (prefersReducedMotion.current) {
			return;
		}

		clearCycle();
		playing = false;
		await tick();

		if (spanRef && inView && !prefersReducedMotion.current) {
			playing = true;
		}
	}

	function handleAnimationEnd(event: AnimationEvent) {
		if (event.target !== spanRef || !repeat || texts.length === 0) {
			return;
		}

		timerRef = setTimeout(() => {
			activeIndex = (activeIndex + 1) % texts.length;
			void play();
		}, repeatDelay * 1000);
	}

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
		const reducedMotion = prefersReducedMotion.current;
		const visible = inView;
		const playOnce = once;
		textKey;

		if (reducedMotion || !visible) {
			untrack(() => {
				playing = false;
				if (!visible && !playOnce) {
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
			void play();
		});

		return clearCycle;
	});
</script>

<span
	bind:this={spanRef}
	class={cn("chroma align-bottom leading-[100%] text-inherit", isMulti && "multi", className)}
	class:playing
	style="--chroma-duration: {duration}s; --chroma-delay: {delay}s; --chroma-gradient: {gradient}; --chroma-width: {widthValue}; {styleProp}"
	onanimationend={handleAnimationEnd}
	{...props}
>
	{texts[activeIndex]}
</span>

<style>
	.chroma {
		color: transparent;
		background-image: var(
			--chroma-gradient,
			linear-gradient(90deg, var(--foreground), var(--foreground))
		);
		background-clip: text;
		background-size: 300% 100%;
		background-position: 100% 0;
		width: var(--chroma-width, auto);
	}

	.chroma.multi {
		display: inline-block;
		overflow: hidden;
		white-space: nowrap;
		vertical-align: bottom;
		transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.chroma.playing {
		animation: chroma-sweep var(--chroma-duration, 1.5s) ease-in-out var(--chroma-delay, 0s)
			both;
		will-change: background-position, filter;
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
		.chroma.playing {
			animation: none;
		}

		.chroma {
			background-position: 0 0 !important;
			filter: none;
		}
	}
</style>

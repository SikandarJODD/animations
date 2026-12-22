<script lang="ts">
	import { cn } from "#lib/utils.js";
	import { useInView, useReducedMotion } from "motion-sv";
	import type { ClassValue, HTMLAttributes } from "svelte/elements";

	const DEFAULT_COLORS = ["#c679c4", "#fa3d1d", "#ffb005", "#e1e1fe", "#0358f7"];

	type DiaTextRevealProps = Omit<
		HTMLAttributes<HTMLSpanElement>,
		"children" | "style" | "color"
	> & {
		text: string;
		colors?: string[];
		textColor?: string;
		duration?: number;
		delay?: number;
		triggerOnView?: boolean;
		once?: boolean;
		class?: ClassValue;
		style?: string;
	};

	let {
		text,
		colors = DEFAULT_COLORS,
		textColor = "var(--foreground)",
		duration = 1.5,
		delay = 0,
		triggerOnView = true,
		once = true,
		class: className,
		style: styleProp = "",
		...props
	}: DiaTextRevealProps = $props();

	let spanRef = $state<HTMLSpanElement | null>(null);

	const reduced = useReducedMotion();
	const view = useInView(
		() => (triggerOnView ? spanRef : null),
		() => ({ once, amount: 0.1 })
	);
	const inView = $derived(triggerOnView ? view.current : true);
</script>

<span
	bind:this={spanRef}
	class={cn("chroma align-bottom leading-[100%] text-inherit", className)}
	class:playing={inView && !reduced.current}
	style="--chroma-duration: {duration}s; --chroma-delay: {delay}s; --chroma-base: {textColor}; --chroma-colors: {colors.length
		? colors.join(', ')
		: textColor}; {styleProp}"
	{...props}
>
	{text}
</span>

<style>
	.chroma {
		display: inline-block;
		white-space: nowrap;
		color: transparent;
		background-image: linear-gradient(
			90deg,
			var(--chroma-base) 0%,
			var(--chroma-base) 33.33%,
			var(--chroma-colors),
			transparent 66.67%,
			transparent 100%
		);
		background-clip: text;
		background-size: 300% 100%;
		background-position: 100% 0;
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

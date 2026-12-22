<script lang="ts">
	import { cn } from "#lib/utils.js";
	import { useInView, useReducedMotion } from "motion-sv";
	import type { SvelteHTMLElements } from "svelte/elements";

	const DEFAULT_COLORS = ["#c679c4", "#fa3d1d", "#ffb005", "#e1e1fe", "#0358f7"];

	type SpanProps = SvelteHTMLElements["span"];
	type DiaTextRevealCssProps = Omit<SpanProps, "children" | "color"> & {
		text: string | string[];
		colors?: string[];
		textColor?: string;
		duration?: number;
		delay?: number;
		repeat?: boolean;
		repeatDelay?: number;
		triggerOnView?: boolean;
		once?: boolean;
	};

	let {
		text,
		colors = DEFAULT_COLORS,
		textColor = "var(--foreground, CanvasText)",
		duration = 1.5,
		delay = 0,
		repeat = false,
		repeatDelay = 0.5,
		triggerOnView = true,
		once = true,
		class: className,
		style = "",
		onanimationend,
		...props
	}: DiaTextRevealCssProps = $props();

	let viewport = $state<HTMLSpanElement | undefined>(undefined);
	let cycle = $state({ textKey: "", count: 0 });
	let timer: ReturnType<typeof setTimeout> | undefined;

	const view = useInView(
		() => (triggerOnView ? viewport : undefined),
		() => ({ once, amount: 0.1 })
	);
	const reducedMotion = useReducedMotion();
	const playing = $derived((!triggerOnView || view.current) && !reducedMotion.current);
	const texts = $derived(Array.isArray(text) ? text : [text]);
	const textKey = $derived(JSON.stringify(texts));
	const run = $derived(cycle.textKey === textKey ? cycle.count : 0);
	const activeText = $derived(texts[run % texts.length] ?? "");
	const repeatKey = $derived(playing && repeat && texts.length > 0 ? textKey : null);

	$effect(() => {
		if (repeatKey !== null) {
			return () => clearTimeout(timer);
		}
	});

	const handleAnimationEnd: NonNullable<SpanProps["onanimationend"]> = (event) => {
		onanimationend?.(event);
		if (
			event.target !== event.currentTarget ||
			!event.animationName.endsWith("dia-text-reveal-sweep") ||
			repeatKey === null
		) {
			return;
		}

		const nextCycle = { textKey: repeatKey, count: run + 1 };
		clearTimeout(timer);
		timer = setTimeout(() => {
			if (repeatKey === nextCycle.textKey) {
				cycle = nextCycle;
			}
		}, repeatDelay * 1000);
	};
</script>

<span bind:this={viewport} class="viewport">
	{#key `${run}:${textKey}`}
		<span
			{...props}
			class={cn("reveal leading-[100%]", { playing }, className)}
			style="--reveal-duration: {duration}s; --reveal-delay: {delay}s; --reveal-base: {textColor}; --reveal-colors: {colors.length
				? colors.join(', ')
				: textColor}; {style}"
			onanimationend={handleAnimationEnd}
		>
			{activeText}
		</span>
	{/key}
</span>

<style>
	.viewport {
		display: inline-block;
		vertical-align: bottom;
	}

	.reveal {
		display: inline-block;
		white-space: nowrap;
		color: transparent;
		background-image: linear-gradient(
			90deg,
			var(--reveal-base) 0%,
			var(--reveal-base) 33.33%,
			var(--reveal-colors),
			transparent 66.67%,
			transparent 100%
		);
		background-clip: text;
		background-size: 300% 100%;
		background-position: 100% 0;
	}

	.reveal.playing {
		animation: dia-text-reveal-sweep var(--reveal-duration) ease-in-out var(--reveal-delay) both;
	}

	@keyframes dia-text-reveal-sweep {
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
		.reveal {
			color: var(--reveal-base);
			background-image: none;
		}

		.reveal.playing {
			animation: none;
		}
	}
</style>

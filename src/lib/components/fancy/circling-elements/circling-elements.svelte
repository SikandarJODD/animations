<script lang="ts">
	import { motion } from "motion-sv";
	import type { Snippet } from "svelte";
	import type { ClassValue, HTMLAttributes } from "svelte/elements";

	import { cn } from "#lib/utils.js";

	export interface CirclingElementsProps extends HTMLAttributes<HTMLDivElement> {
		items: Snippet[];
		radius?: number;
		duration?: number;
		easing?: string;
		direction?: "normal" | "reverse";
		class?: ClassValue;
		pauseOnHover?: boolean;
	}

	let {
		items,
		radius = 100,
		duration = 10,
		easing = "linear",
		direction = "normal",
		class: className,
		pauseOnHover = false,
		...props
	}: CirclingElementsProps = $props();

	// Pass snippets in this array; its length automatically determines the spacing between items.
	let itemCount = $derived(items.length);
</script>

<div class={cn("group/circling relative z-0", className)} {...props}>
	{#each items as item, index}
		{@const offset = itemCount === 0 ? 0 : (index * 360) / itemCount}
		<motion.div
			style={{
				"--radius": String(radius),
				"--offset": String(offset),
				animationName: "circling",
				animationDuration: `${duration}s`,
				animationTimingFunction: easing,
				animationIterationCount: "infinite",
				animationDirection: direction,
			}}
			class={cn(
				"animate-circling absolute -translate-x-1/2 -translate-y-1/2 transform-gpu",
				pauseOnHover && "group-hover/circling:![animation-play-state:paused]"
			)}
		>
			{@render item()}
		</motion.div>
	{/each}
</div>

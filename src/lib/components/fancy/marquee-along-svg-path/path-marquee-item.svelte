<script lang="ts" module>
	export interface PathCssVariable {
		property: `--${string}`;
		from: string | number;
		to: string | number;
	}
</script>

<script lang="ts">
	import { clamp, mix, useTransform, type MotionValue } from "motion-sv";
	import { watch } from "runed";
	import type { Snippet } from "svelte";

	import { wrapProgress } from "./path-marquee-motion.svelte.js";

	interface Props {
		offset: MotionValue<number>;
		spacing: number;
		easing?: (progress: number) => number;
		duplicate: boolean;
		zIndex?: { base: number; range: number };
		cssVariables: readonly PathCssVariable[];
		onHoverChange?: (hovered: boolean) => void;
		children: Snippet;
	}

	let {
		offset,
		spacing,
		easing,
		duplicate,
		zIndex,
		cssVariables,
		onHoverChange,
		children,
	}: Props = $props();

	let element = $state<HTMLDivElement>();
	let mixers = $derived(
		cssVariables.map(({ property, from, to }) => ({ property, valueAt: mix(from, to) }))
	);

	/*
	 *                        +--> offset-distance
	 *  offset + spacing      |
	 *        -> wrap -> ease-+--> z-index
	 *                        |
	 *                        +--> custom CSS values
	 */
	const progress = useTransform(() => {
		const position = wrapProgress(offset.get() + spacing) / 100;
		return easing ? easing(position) : position;
	});

	watch([() => element, () => zIndex, () => mixers], ([node, stack, variables]) => {
		if (!node) return;

		const style = node.style;

		// One number drives all of the item's styles, even while it wraps around the path.
		function update(position: number) {
			style.offsetDistance = `${position * 100}%`;
			if (stack) {
				const nextZIndex = String(Math.floor(stack.base + position * stack.range));
				if (style.zIndex !== nextZIndex) style.zIndex = nextZIndex;
			}
			if (variables.length) {
				const fraction = clamp(0, 1, position);
				for (const { property, valueAt } of variables) {
					style.setProperty(property, String(valueAt(fraction)));
				}
			}
		}

		update(progress.get());
		const unsubscribe = progress.on("change", update);
		return () => {
			unsubscribe();
			style.removeProperty("z-index");
			for (const { property } of variables) style.removeProperty(property);
		};
	});
</script>

<div
	bind:this={element}
	class="path-item"
	style:offset-distance={`${progress.get() * 100}%`}
	aria-hidden={duplicate || undefined}
	onpointerenter={(event) => {
		if (event.pointerType !== "touch") onHoverChange?.(true);
	}}
	onpointerleave={() => onHoverChange?.(false)}
>
	{#if duplicate}
		<div inert>{@render children()}</div>
	{:else}
		{@render children()}
	{/if}
</div>

<style>
	.path-item {
		position: absolute;
		top: 0;
		left: 0;
		pointer-events: auto;
		offset-path: var(--marquee-path);
	}
</style>

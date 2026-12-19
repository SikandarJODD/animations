<script lang="ts" module>
	import type { Snippet } from "svelte";
	import type { ClassValue } from "svelte/elements";

	import type { PathCssVariable } from "./path-marquee-item.svelte";
	import type { PreserveAspectRatio } from "./path-marquee-layout.js";
	import type { PathMarqueeMotionOptions } from "./path-marquee-motion.svelte.js";

	export type { PathCssVariable, PreserveAspectRatio };

	export interface MarqueeAlongSvgPathProps<T> extends Partial<PathMarqueeMotionOptions> {
		items: readonly T[];
		children: Snippet<[item: T, index: number]>;
		getItemKey?: (item: T, index: number) => string | number;
		class?: ClassValue;
		path: string;
		pathId?: string;
		preserveAspectRatio?: PreserveAspectRatio;
		showPath?: boolean;
		width?: string | number;
		height?: string | number;
		viewBox?: string;
		easing?: (progress: number) => number;
		repeat?: number;
		grabCursor?: boolean;
		enableRollingZIndex?: boolean;
		zIndexBase?: number;
		zIndexRange?: number;
		cssVariableInterpolation?: readonly PathCssVariable[];
		responsive?: boolean;
	}
</script>

<script lang="ts" generics="T">
	import { watch } from "runed";

	import PathMarqueeItem from "./path-marquee-item.svelte";
	import { getPathLayout } from "./path-marquee-layout.js";
	import { createPathMarqueeMotion } from "./path-marquee-motion.svelte.js";

	const defaultSpring = { damping: 50, stiffness: 400 };

	let {
		items,
		children,
		getItemKey,
		class: className,
		path,
		pathId,
		preserveAspectRatio = "xMidYMid meet",
		showPath = false,
		width = "100%",
		height = "100%",
		viewBox = "0 0 100 100",
		baseVelocity = 5,
		direction = "normal",
		easing,
		slowdownOnHover = false,
		slowDownFactor = 0.3,
		slowDownSpringConfig = defaultSpring,
		useScrollVelocity = false,
		scrollAwareDirection = false,
		scrollSpringConfig = defaultSpring,
		scrollContainer,
		repeat = 3,
		draggable = false,
		dragSensitivity = 0.2,
		dragVelocityDecay = 0.96,
		dragAwareDirection = false,
		grabCursor = false,
		enableRollingZIndex = true,
		zIndexBase = 1,
		zIndexRange = 10,
		cssVariableInterpolation = [],
		responsive = false,
	}: MarqueeAlongSvgPathProps<T> = $props();

	const id = $props.id();
	let root = $state<HTMLDivElement>();
	let svg = $state<SVGSVGElement>();
	let viewport = $state.raw<{ width: number; height: number }>();

	let copyCount = $derived(Number.isFinite(repeat) ? Math.max(0, Math.floor(repeat)) : 0);
	let itemCount = $derived(items.length * copyCount);
	let layout = $derived(getPathLayout(path, viewBox, preserveAspectRatio, viewport, responsive));
	let offsetPath = $derived(layout.path ? `path(${JSON.stringify(layout.path)})` : "none");
	let zIndex = $derived(
		enableRollingZIndex ? { base: zIndexBase, range: zIndexRange } : undefined
	);

	let motionOptions = $derived({
		baseVelocity,
		direction,
		slowdownOnHover,
		slowDownFactor,
		slowDownSpringConfig,
		useScrollVelocity,
		scrollAwareDirection,
		scrollSpringConfig,
		scrollContainer,
		draggable,
		dragSensitivity,
		dragVelocityDecay,
		dragAwareDirection,
	});

	const marquee = createPathMarqueeMotion(
		() => root,
		() => motionOptions,
		() => itemCount > 0
	);

	watch(
		() => svg,
		(element) => {
			if (!element) return;

			// Read the SVG box in local pixels, even if a parent has a CSS transform.
			const observer = new ResizeObserver(([{ contentRect }]) => {
				const { width, height } = contentRect;
				viewport = { width, height };
			});
			observer.observe(element);
			return () => observer.disconnect();
		}
	);
</script>

<div
	bind:this={root}
	class={["relative", { draggable }, className]}
	role="presentation"
	style:cursor={draggable && grabCursor ? (marquee.dragging ? "grabbing" : "grab") : undefined}
	onpointerdown={draggable ? marquee.startDrag : undefined}
	onpointermove={draggable ? marquee.moveDrag : undefined}
	onpointerup={draggable ? marquee.endDrag : undefined}
	onpointercancel={draggable ? marquee.endDrag : undefined}
	onpointerleave={draggable ? marquee.endDrag : undefined}
	onlostpointercapture={draggable ? marquee.endDrag : undefined}
	ondragstart={draggable ? (event) => event.preventDefault() : undefined}
>
	<div class="relative h-full">
		<svg
			bind:this={svg}
			class="block"
			xmlns="http://www.w3.org/2000/svg"
			{width}
			{height}
			{viewBox}
			{preserveAspectRatio}
			aria-hidden="true"
		>
			<path
				id={pathId ?? `marquee-path-${id}`}
				d={path}
				stroke={showPath ? "currentColor" : "none"}
				fill="none"
			/>
		</svg>

		<div
			class="item-layer"
			style:transform={layout.transform}
			style:--marquee-path={offsetPath}
		>
			{#each { length: copyCount } as _, copy (copy)}
				{#each items as item, index (getItemKey?.(item, index) ?? index)}
					<PathMarqueeItem
						offset={marquee.offset}
						spacing={((copy * items.length + index) * 100) / itemCount}
						{easing}
						duplicate={copy > 0}
						{zIndex}
						cssVariables={cssVariableInterpolation}
						onHoverChange={slowdownOnHover ? marquee.setHovered : undefined}
					>
						{@render children(item, index)}
					</PathMarqueeItem>
				{/each}
			{/each}
		</div>
	</div>
</div>

<style>
	.draggable {
		touch-action: pan-y pinch-zoom;
		user-select: none;
	}

	.item-layer {
		position: absolute;
		inset: 0;
		isolation: isolate;
		pointer-events: none;
		transform-origin: top left;
	}
</style>

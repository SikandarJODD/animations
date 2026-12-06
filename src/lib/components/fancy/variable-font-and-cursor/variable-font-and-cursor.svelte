<script lang="ts" module>
	import type { Snippet } from "svelte";
	import type { ClassValue, SvelteHTMLElements } from "svelte/elements";
	import type { MotionHTMLAttributes, MotionProps } from "motion-sv";

	type ElementType = keyof SvelteHTMLElements;
	type MotionSpanProps = Omit<
		MotionProps<"span"> & MotionHTMLAttributes<"span">,
		"as" | "children" | "class"
	>;

	export interface FontVariationAxis {
		name: string;
		min: number;
		max: number;
	}

	export interface FontVariationMapping {
		x: FontVariationAxis;
		y: FontVariationAxis;
	}

	export interface VariableFontAndCursorProps extends MotionSpanProps {
		children?: Snippet;
		as?: ElementType;
		fontVariationMapping: FontVariationMapping;
		containerRef: HTMLElement | SVGElement | null;
		class?: ClassValue;
	}
</script>

<script lang="ts">
	import { motion, useAnimationFrame } from "motion-sv";

	import { useMousePosition } from "#lib/hooks/use-mouse-position.svelte.js";
	import { cn } from "#lib/utils.js";

	let {
		children,
		as = "span",
		fontVariationMapping,
		containerRef,
		class: className,
		...props
	}: VariableFontAndCursorProps = $props();

	const mousePosition = useMousePosition(() => containerRef);
	let element = $state<HTMLElement | SVGElement | null>(null);
	let MotionComponent = $derived(motion[as]);

	function interpolateFontVariationSettings(xPosition: number, yPosition: number) {
		if (!containerRef) {
			return "normal";
		}

		const containerWidth = containerRef.clientWidth;
		const containerHeight = containerRef.clientHeight;
		const xProgress =
			containerWidth > 0 ? Math.min(Math.max(xPosition / containerWidth, 0), 1) : 0;
		const yProgress =
			containerHeight > 0 ? Math.min(Math.max(yPosition / containerHeight, 0), 1) : 0;
		const xValue =
			fontVariationMapping.x.min +
			(fontVariationMapping.x.max - fontVariationMapping.x.min) * xProgress;
		const yValue =
			fontVariationMapping.y.min +
			(fontVariationMapping.y.max - fontVariationMapping.y.min) * yProgress;

		return `'${fontVariationMapping.x.name}' ${xValue}, '${fontVariationMapping.y.name}' ${yValue}`;
	}

	useAnimationFrame(() => {
		if (!element) {
			return;
		}

		element.style.fontVariationSettings = interpolateFontVariationSettings(
			mousePosition.x,
			mousePosition.y
		);
	});
</script>

<MotionComponent bind:ref={element} class={cn(className)} {...props}>
	<span class="inline-block">{@render children?.()}</span>
</MotionComponent>

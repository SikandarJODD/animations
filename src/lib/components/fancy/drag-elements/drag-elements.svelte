<script lang="ts" generics="T">
	import type { Snippet } from "svelte";
	import type { ClassValue } from "svelte/elements";
	import { motion, type MotionProps } from "motion-sv";
	import { watch } from "runed";

	import { cn } from "#lib/utils.js";

	type DragElastic = NonNullable<MotionProps<"div">["dragElastic"]>;
	type DragConstraints = Exclude<MotionProps<"div">["dragConstraints"], false | undefined>;
	type DragTransition = NonNullable<MotionProps<"div">["dragTransition"]>;

	type DragElementsProps = {
		items: T[];
		children: Snippet<[T, number]>;
		dragElastic?: DragElastic;
		dragConstraints?: DragConstraints;
		dragMomentum?: boolean;
		dragTransition?: DragTransition;
		dragPropagation?: boolean;
		selectedOnTop?: boolean;
		class?: ClassValue;
	};

	let {
		items,
		children,
		dragElastic = 0.5,
		dragConstraints,
		dragMomentum = true,
		dragTransition = { bounceStiffness: 200, bounceDamping: 300 },
		dragPropagation = true,
		selectedOnTop = true,
		class: className,
	}: DragElementsProps = $props();

	let constraintsRef = $state<HTMLDivElement | null>(null);
	let zIndices = $state<number[]>([]);
	let isDragging = $state(false);

	watch([() => items, () => items.length], ([currentItems]) => {
		zIndices = Array.from({ length: currentItems.length }, (_, index) => index);
	});

	function bringToFront(index: number) {
		if (!selectedOnTop) return;

		zIndices = [...zIndices.filter((itemIndex) => itemIndex !== index), index];
	}
</script>

<div bind:this={constraintsRef} class={cn("relative h-full w-full", className)}>
	{#each items as item, index}
		<motion.div
			drag
			{dragElastic}
			dragConstraints={dragConstraints ?? constraintsRef ?? undefined}
			{dragMomentum}
			{dragTransition}
			{dragPropagation}
			style={{
				zIndex: zIndices.indexOf(index),
				cursor: isDragging ? "grabbing" : "grab",
			}}
			onDragStart={() => {
				bringToFront(index);
				isDragging = true;
			}}
			onDragEnd={() => (isDragging = false)}
			whileDrag={{ cursor: "grabbing" }}
			class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
		>
			{@render children(item, index)}
		</motion.div>
	{/each}
</div>

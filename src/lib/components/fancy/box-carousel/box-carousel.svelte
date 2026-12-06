<script lang="ts" module>
	import type { SpringOptions, ValueAnimationTransition } from "motion-sv";
	import type { ClassValue, HTMLAttributes } from "svelte/elements";

	export interface CarouselItem {
		/** Unique identifier for the carousel item. */
		id: string;
		/** The kind of media rendered by the carousel. */
		type: "image" | "video";
		/** Source URL for the image or video. */
		src: string;
		/** Alternative text for images and the carousel announcement. */
		alt?: string;
		/** Poster image displayed before a video starts playing. */
		poster?: string;
	}

	export type RotationDirection = "top" | "bottom" | "left" | "right";
	export type SpringConfig = Pick<SpringOptions, "stiffness" | "damping" | "mass">;

	export interface BoxCarouselRef {
		next: () => void;
		prev: () => void;
		getCurrentItemIndex: () => number;
	}

	export interface BoxCarouselProps extends Omit<
		HTMLAttributes<HTMLDivElement>,
		"class" | "onkeydown" | "onmousedown" | "ontouchstart"
	> {
		items: CarouselItem[];
		/** Width of the carousel in pixels. */
		width: number;
		/** Height of the carousel in pixels. */
		height: number;
		class?: ClassValue;
		/** Shows translucent, labelled faces instead of media. */
		debug?: boolean;
		/** Perspective depth in pixels. */
		perspective?: number;
		direction?: RotationDirection;
		transition?: ValueAnimationTransition<number>;
		snapTransition?: ValueAnimationTransition<number>;
		dragSpring?: SpringConfig;
		autoPlay?: boolean;
		autoPlayInterval?: number;
		onIndexChange?: (index: number) => void;
		enableDrag?: boolean;
		dragSensitivity?: number;
		onkeydown?: (event: KeyboardEvent) => void;
		onmousedown?: (event: MouseEvent) => void;
		ontouchstart?: (event: TouchEvent) => void;
	}
</script>

<script lang="ts">
	import {
		animate,
		motion,
		useMotionValue,
		useReducedMotion,
		useSpring,
		useTransform,
		type AnimationPlaybackControls,
	} from "motion-sv";
	import { watch } from "runed";

	import { cn } from "#lib/utils.js";

	const defaultTransition = {
		duration: 1.25,
		ease: [0.953, 0.001, 0.019, 0.995],
	} satisfies ValueAnimationTransition<number>;

	const defaultSnapTransition = {
		type: "spring",
		damping: 30,
		stiffness: 200,
	} satisfies ValueAnimationTransition<number>;

	const defaultDragSpring = {
		stiffness: 200,
		damping: 30,
	} satisfies SpringConfig;

	let {
		items,
		width,
		height,
		class: className,
		debug = false,
		perspective = 600,
		direction = "left",
		transition = defaultTransition,
		snapTransition = defaultSnapTransition,
		dragSpring = defaultDragSpring,
		autoPlay = false,
		autoPlayInterval = 3000,
		onIndexChange,
		enableDrag = true,
		dragSensitivity = 0.5,
		onkeydown,
		onmousedown,
		ontouchstart,
		...props
	}: BoxCarouselProps = $props();

	let currentItemIndex = $state(0);
	let currentFrontFaceIndex = $state(1);
	let faceItemIndexes = $state([0, 0, 0, 0]);
	let currentRotation = $state(0);
	let isRotating = false;
	let pendingIndexChange: number | null = null;
	let isDragging = $state(false);
	let startPosition = { x: 0, y: 0 };
	let startRotation = 0;
	let activeAnimation: AnimationPlaybackControls | undefined;

	const baseRotateX = useMotionValue(0);
	const baseRotateY = useMotionValue(0);
	const springRotateX = useSpring(baseRotateX, () => dragSpring);
	const springRotateY = useSpring(baseRotateY, () => dragSpring);
	const reducedMotion = useReducedMotion();

	let isVertical = $derived(direction === "top" || direction === "bottom");
	let depth = $derived(isVertical ? height : width);
	let resolvedTransition = $derived(
		reducedMotion.current
			? ({ duration: 0 } satisfies ValueAnimationTransition<number>)
			: transition
	);
	let resolvedSnapTransition = $derived(
		reducedMotion.current
			? ({ duration: 0 } satisfies ValueAnimationTransition<number>)
			: snapTransition
	);

	const cubeTransform = useTransform(() => {
		const useDragSpring = isDragging && !reducedMotion.current;
		const rotateX = (useDragSpring ? springRotateX : baseRotateX).get();
		const rotateY = (useDragSpring ? springRotateY : baseRotateY).get();

		return `translateZ(-${depth / 2}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
	});

	let faceTransforms = $derived.by(() => {
		switch (direction) {
			case "top":
				return [
					`rotateX(90deg) translateZ(${height / 2}px)`,
					`rotateY(0deg) translateZ(${depth / 2}px)`,
					`rotateX(-90deg) translateZ(${height / 2}px)`,
					`rotateY(180deg) translateZ(${depth / 2}px) rotateZ(180deg)`,
				];
			case "right":
				return [
					`rotateY(90deg) translateZ(${width / 2}px)`,
					`rotateY(0deg) translateZ(${depth / 2}px)`,
					`rotateY(-90deg) translateZ(${width / 2}px)`,
					`rotateY(180deg) translateZ(${depth / 2}px)`,
				];
			case "bottom":
				return [
					`rotateX(-90deg) translateZ(${height / 2}px)`,
					`rotateY(0deg) translateZ(${depth / 2}px)`,
					`rotateX(90deg) translateZ(${height / 2}px)`,
					`rotateY(180deg) translateZ(${depth / 2}px) rotateZ(180deg)`,
				];
			case "left":
			default:
				return [
					`rotateY(-90deg) translateZ(${width / 2}px)`,
					`rotateY(0deg) translateZ(${depth / 2}px)`,
					`rotateY(90deg) translateZ(${width / 2}px)`,
					`rotateY(180deg) translateZ(${depth / 2}px)`,
				];
		}
	});

	function wrapIndex(index: number, length = items.length) {
		return length === 0 ? 0 : ((index % length) + length) % length;
	}

	function resetCarousel(length: number) {
		activeAnimation?.stop();
		activeAnimation = undefined;
		currentItemIndex = 0;
		currentFrontFaceIndex = 1;
		faceItemIndexes = [wrapIndex(-1, length), 0, wrapIndex(1, length), wrapIndex(2, length)];
		currentRotation = 0;
		isRotating = false;
		isDragging = false;
		pendingIndexChange = null;
		baseRotateX.set(0);
		baseRotateY.set(0);
	}

	function finishRotation(triggeredBy: "next" | "prev") {
		if (!isRotating || pendingIndexChange === null) return;

		isRotating = false;
		const newFrontFaceIndex = wrapIndex(
			currentFrontFaceIndex + (triggeredBy === "next" ? 1 : -1),
			4
		);
		const currentBackFaceIndex = wrapIndex(
			newFrontFaceIndex + (triggeredBy === "next" ? 2 : 3),
			4
		);
		const nextItemIndex = pendingIndexChange;
		const indexOffset = triggeredBy === "next" ? 2 : -1;

		currentItemIndex = nextItemIndex;
		onIndexChange?.(nextItemIndex);
		faceItemIndexes[currentBackFaceIndex] = wrapIndex(nextItemIndex + indexOffset);
		faceItemIndexes = [...faceItemIndexes];
		pendingIndexChange = null;
		currentFrontFaceIndex = newFrontFaceIndex;
	}

	function animateRotation(
		target: number,
		triggeredBy: "next" | "prev",
		animationTransition: ValueAnimationTransition<number>
	) {
		const rotation = isVertical ? baseRotateX : baseRotateY;
		activeAnimation?.stop();
		activeAnimation = animate(rotation, target, {
			...animationTransition,
			onComplete: () => {
				currentRotation = target;
				finishRotation(triggeredBy);
				activeAnimation = undefined;
			},
		});
	}

	function rotationDeltaFor(action: "next" | "prev") {
		const nextSign = direction === "top" || direction === "right" ? 1 : -1;
		return (action === "next" ? nextSign : -nextSign) * 90;
	}

	export function next() {
		if (items.length === 0 || isRotating) return;

		isRotating = true;
		pendingIndexChange = wrapIndex(currentItemIndex + 1);
		animateRotation(currentRotation + rotationDeltaFor("next"), "next", resolvedTransition);
	}

	export function prev() {
		if (items.length === 0 || isRotating) return;

		isRotating = true;
		pendingIndexChange = wrapIndex(currentItemIndex - 1);
		animateRotation(currentRotation + rotationDeltaFor("prev"), "prev", resolvedTransition);
	}

	export function getCurrentItemIndex() {
		return currentItemIndex;
	}

	function handleDragStart(event: MouseEvent | TouchEvent) {
		if (!enableDrag || isRotating || items.length === 0) return;

		const point = "touches" in event ? event.touches[0] : event;
		if (!point) return;

		isDragging = true;
		startPosition = { x: point.clientX, y: point.clientY };
		startRotation = currentRotation;
		event.preventDefault();
	}

	function handleDragMove(event: MouseEvent | TouchEvent) {
		if (!isDragging || isRotating) return;

		const point = "touches" in event ? event.touches[0] : event;
		if (!point) return;

		const delta = isVertical
			? point.clientY - startPosition.y
			: point.clientX - startPosition.x;
		const rotationDelta = (delta * dragSensitivity) / 2;
		const directionSign = direction === "top" || direction === "right" ? 1 : -1;
		const unclampedRotation = startRotation + rotationDelta * directionSign;
		const nextRotation = Math.max(
			startRotation - 120,
			Math.min(startRotation + 120, unclampedRotation)
		);

		(isVertical ? baseRotateX : baseRotateY).set(nextRotation);
	}

	function handleDragEnd() {
		if (!isDragging) return;

		isDragging = false;
		const rotation = isVertical ? baseRotateX : baseRotateY;
		const snappedRotation = Math.round(rotation.get() / 90) * 90;
		const steps = Math.round((snappedRotation - currentRotation) / 90);

		if (steps === 0) {
			activeAnimation?.stop();
			activeAnimation = animate(rotation, currentRotation, {
				...resolvedSnapTransition,
				onComplete: () => {
					activeAnimation = undefined;
				},
			});
			return;
		}

		isRotating = true;
		pendingIndexChange = wrapIndex(currentItemIndex + steps);
		animateRotation(snappedRotation, steps > 0 ? "next" : "prev", resolvedSnapTransition);
	}

	function handleKeyDown(event: KeyboardEvent) {
		if (!isRotating) {
			if (event.key === "ArrowLeft" && !isVertical) {
				event.preventDefault();
				prev();
			} else if (event.key === "ArrowRight" && !isVertical) {
				event.preventDefault();
				next();
			} else if (event.key === "ArrowUp" && isVertical) {
				event.preventDefault();
				prev();
			} else if (event.key === "ArrowDown" && isVertical) {
				event.preventDefault();
				next();
			}
		}

		onkeydown?.(event);
	}

	function handleMouseDown(event: MouseEvent) {
		handleDragStart(event);
		onmousedown?.(event);
	}

	function handleTouchStart(event: TouchEvent) {
		handleDragStart(event);
		ontouchstart?.(event);
	}

	watch(
		() => items.length,
		(length) => {
			resetCarousel(length);

			return () => activeAnimation?.stop();
		}
	);

	watch(
		() => enableDrag,
		(dragEnabled) => {
			if (!dragEnabled) {
				isDragging = false;
				return;
			}

			window.addEventListener("mousemove", handleDragMove);
			window.addEventListener("mouseup", handleDragEnd);
			window.addEventListener("touchmove", handleDragMove, { passive: true });
			window.addEventListener("touchend", handleDragEnd);
			window.addEventListener("touchcancel", handleDragEnd);

			return () => {
				window.removeEventListener("mousemove", handleDragMove);
				window.removeEventListener("mouseup", handleDragEnd);
				window.removeEventListener("touchmove", handleDragMove);
				window.removeEventListener("touchend", handleDragEnd);
				window.removeEventListener("touchcancel", handleDragEnd);
			};
		}
	);

	watch(
		[() => autoPlay, () => autoPlayInterval, () => items.length],
		([shouldAutoPlay, interval, itemCount]) => {
			if (!shouldAutoPlay || itemCount === 0) return;

			const intervalId = window.setInterval(next, interval);
			return () => window.clearInterval(intervalId);
		}
	);
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (focus enables the carousel's arrow-key controls) -->
<div
	class={cn(
		"relative focus-visible:outline-2 focus-visible:outline-offset-2",
		enableDrag && "cursor-move touch-none select-none",
		className
	)}
	style:width="{width}px"
	style:height="{height}px"
	style:perspective="{perspective}px"
	tabindex="0"
	role="region"
	aria-roledescription="carousel"
	aria-label={`3D carousel with ${items.length} items`}
	onkeydown={handleKeyDown}
	onmousedown={handleMouseDown}
	ontouchstart={handleTouchStart}
	{...props}
>
	<p class="sr-only" aria-live="polite" aria-atomic="true">
		{#if items.length > 0}
			Showing item {currentItemIndex + 1} of {items.length}:
			{items[currentItemIndex]?.alt || `Item ${currentItemIndex + 1}`}
		{:else}
			The carousel is empty.
		{/if}
	</p>

	<motion.div class="relative h-full w-full transform-3d" style={{ transform: cubeTransform }}>
		{#each faceTransforms as faceTransform, faceIndex (faceIndex)}
			{@const item = items[faceItemIndexes[faceIndex]]}
			<div
				class={cn("absolute overflow-hidden", debug && "opacity-50 backface-visible")}
				style:width="{width}px"
				style:height="{height}px"
				style:transform={faceTransform}
				style:background-color={debug
					? ["#ff9999", "#99ff99", "#9999ff", "#ffff99"][faceIndex]
					: undefined}
			>
				{#if debug}
					<div class="flex h-full w-full items-center justify-center border text-2xl">
						{item?.id ?? "Empty"}
					</div>
				{:else if item?.type === "video"}
					<video
						src={item.src}
						poster={item.poster}
						class="h-full w-full object-cover"
						muted
						loop
						autoplay
						playsinline
					></video>
				{:else if item}
					<img
						src={item.src}
						alt={item.alt ?? ""}
						{width}
						{height}
						draggable="false"
						class="h-full w-full object-cover"
					/>
				{/if}
			</div>
		{/each}
	</motion.div>
</div>

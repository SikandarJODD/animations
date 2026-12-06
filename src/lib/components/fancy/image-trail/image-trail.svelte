<script lang="ts" module>
	import type { AnimationOptions, DOMKeyframesDefinition } from "motion-sv";
	import type { Snippet } from "svelte";
	import type { ClassValue, HTMLAttributes, SvelteHTMLElements } from "svelte/elements";

	export type ImageTrailElement = keyof SvelteHTMLElements;
	export type ImageTrailZIndexDirection = "new-on-top" | "old-on-top";

	export interface ImageTrailProps extends HTMLAttributes<HTMLElement> {
		children: Snippet;
		as?: ImageTrailElement;
		threshold?: number;
		intensity?: number;
		keyframes?: DOMKeyframesDefinition;
		keyframesOptions?: AnimationOptions;
		trailElementAnimationKeyframes?: {
			x?: AnimationOptions;
			y?: AnimationOptions;
		};
		repeatChildren?: number;
		baseZIndex?: number;
		zIndexDirection?: ImageTrailZIndexDirection;
		class?: ClassValue;
	}
</script>

<script lang="ts">
	import { useAnimate } from "motion-sv";
	import { watch } from "runed";

	import { cn } from "#lib/utils.js";

	const defaultTrailElementAnimationKeyframes = {
		x: { duration: 1, type: "tween", ease: "easeOut" },
		y: { duration: 1, type: "tween", ease: "easeOut" },
	} satisfies NonNullable<ImageTrailProps["trailElementAnimationKeyframes"]>;

	let {
		children,
		as = "div",
		threshold = 100,
		intensity = 0.3,
		keyframes,
		keyframesOptions,
		trailElementAnimationKeyframes = defaultTrailElementAnimationKeyframes,
		repeatChildren = 3,
		baseZIndex = 0,
		zIndexDirection = "new-on-top",
		class: className,
		onmousemove,
		...props
	}: ImageTrailProps = $props();

	let [scope, animate] = useAnimate<HTMLElement>();
	let allImages: HTMLElement[] = [];
	let currentId = 0;
	let lastMousePos = { x: 0, y: 0 };
	let cachedMousePos = { x: 0, y: 0 };
	let zIndices: number[] = [];

	let clampedIntensity = $derived(Math.max(0.0001, Math.min(1, intensity)));
	let repetitions = $derived(Array.from({ length: repeatChildren }));

	const lerp = (a: number, b: number, amount: number) => (1 - amount) * a + amount * b;
	const distance = (x1: number, y1: number, x2: number, y2: number) =>
		Math.hypot(x2 - x1, y2 - y1);

	function refreshItems(container: HTMLElement) {
		allImages = Array.from(container.querySelectorAll<HTMLElement>(".image-trail-item"));
		zIndices = Array.from({ length: allImages.length }, (_, index) => index);
		currentId = allImages.length === 0 ? 0 : currentId % allImages.length;
	}

	watch([() => scope.current, () => repeatChildren], ([container]) => {
		if (!container) {
			allImages = [];
			zIndices = [];
			currentId = 0;
			return;
		}

		refreshItems(container);

		const observer = new MutationObserver(() => refreshItems(container));
		observer.observe(container, { childList: true, subtree: true });

		return () => observer.disconnect();
	});

	function handleMouseMove(event: MouseEvent) {
		const container = scope.current;
		if (!container) return;

		const containerRect = container.getBoundingClientRect();
		const mousePos = {
			x: event.clientX - containerRect.left,
			y: event.clientY - containerRect.top,
		};

		cachedMousePos.x = lerp(cachedMousePos.x || mousePos.x, mousePos.x, clampedIntensity);
		cachedMousePos.y = lerp(cachedMousePos.y || mousePos.y, mousePos.y, clampedIntensity);

		const traveledDistance = distance(mousePos.x, mousePos.y, lastMousePos.x, lastMousePos.y);

		if (traveledDistance <= threshold || allImages.length === 0) return;

		const itemCount = allImages.length;
		const current = currentId;

		if (zIndexDirection === "new-on-top") {
			for (let index = 0; index < itemCount; index += 1) {
				if (index !== current) zIndices[index] -= 1;
			}
			zIndices[current] = itemCount - 1;
		} else {
			for (let index = 0; index < itemCount; index += 1) {
				if (index !== current) zIndices[index] += 1;
			}
			zIndices[current] = 0;
		}

		const currentImage = allImages[current];
		currentImage.style.display = "block";

		allImages.forEach((image, index) => {
			image.style.zIndex = String(zIndices[index] + baseZIndex);
		});

		animate(
			currentImage,
			{
				x: [
					cachedMousePos.x - currentImage.offsetWidth / 2,
					mousePos.x - currentImage.offsetWidth / 2,
				],
				y: [
					cachedMousePos.y - currentImage.offsetHeight / 2,
					mousePos.y - currentImage.offsetHeight / 2,
				],
				...keyframes,
			},
			{
				...trailElementAnimationKeyframes.x,
				...trailElementAnimationKeyframes.y,
				...keyframesOptions,
			}
		);

		currentId = (current + 1) % itemCount;
		lastMousePos = mousePos;
	}

	function handleContainerMouseMove(
		event: MouseEvent & { currentTarget: EventTarget & HTMLElement }
	) {
		onmousemove?.(event);
		if (!event.defaultPrevented) handleMouseMove(event);
	}
</script>

<svelte:element
	this={as}
	bind:this={scope.current}
	class={cn("relative h-full w-full", className)}
	{...props}
	onmousemove={handleContainerMouseMove}
>
	{#each repetitions as _, index (index)}
		{@render children()}
	{/each}
</svelte:element>

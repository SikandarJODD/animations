<script lang="ts" module>
	const DEFAULT_BODY_OPTIONS = {
		friction: 0.1,
		restitution: 0.1,
		density: 0.001,
		isStatic: false,
	};
</script>

<script lang="ts">
	import { motion, useMotionValue } from "motion-sv";
	import { watch } from "runed";
	import { onMount } from "svelte";

	import { cn } from "#lib/utils.js";

	import { useGravityContext } from "./gravity-context.svelte.js";
	import type { MatterBodyProps } from "./types.js";

	let {
		children,
		matterBodyOptions = DEFAULT_BODY_OPTIONS,
		isDraggable = true,
		bodyType = "rectangle",
		sampleLength = 15,
		x = 0,
		y = 0,
		angle = 0,
		class: className,
		...props
	}: MatterBodyProps = $props();

	const id = Symbol("matter-body");
	const context = useGravityContext();
	const motionX = useMotionValue(0);
	const motionY = useMotionValue(0);
	const motionRotate = useMotionValue(0);

	let element = $state<HTMLElement | null>(null);

	function getBodyProps(): MatterBodyProps {
		return {
			matterBodyOptions,
			isDraggable,
			bodyType,
			sampleLength,
			x,
			y,
			angle,
		};
	}

	watch(
		[
			() => matterBodyOptions,
			() => isDraggable,
			() => bodyType,
			() => sampleLength,
			() => x,
			() => y,
			() => angle,
		],
		() => {
			if (element) {
				context.refreshElement(id);
			}
		},
		{ lazy: true }
	);

	onMount(() => {
		if (!element) return;

		context.registerElement(id, element, getBodyProps, {
			x: motionX,
			y: motionY,
			rotate: motionRotate,
		});

		const resizeObserver = new ResizeObserver(() => context.refreshElement(id));
		resizeObserver.observe(element);

		return () => {
			resizeObserver.disconnect();
			context.unregisterElement(id);
		};
	});
</script>

<motion.div
	bind:ref={element}
	class={cn("absolute top-0 left-0 will-change-transform", className)}
	style={{ x: motionX, y: motionY, rotate: motionRotate }}
	{...props}
>
	{@render children?.()}
</motion.div>

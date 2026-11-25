<script lang="ts" module>
	import type { Snippet } from "svelte";
	import type { ClassValue } from "svelte/elements";
	import type { MotionHTMLAttributes, MotionProps } from "motion-sv";

	type MotionDivProps = Omit<
		MotionProps<"div"> & MotionHTMLAttributes<"div">,
		"children" | "class" | "style"
	>;

	export interface FloatProps extends MotionDivProps {
		children?: Snippet;
		/** Controls how quickly the element moves. */
		speed?: number;
		/** Maximum translation on the x, y, and z axes, in pixels. */
		amplitude?: [number, number, number];
		/** Maximum rotation around the x, y, and z axes, in degrees. */
		rotationRange?: [number, number, number];
		/** Phase offset used to desynchronize multiple floating elements. */
		timeOffset?: number;
		class?: ClassValue;
	}
</script>

<script lang="ts">
	import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion-sv";
	import { watch } from "runed";

	import { cn } from "#lib/utils.js";

	let {
		children,
		speed = 0.5,
		amplitude = [10, 30, 30],
		rotationRange = [15, 15, 7.5],
		timeOffset = 0,
		class: className,
		...props
	}: FloatProps = $props();

	const x = useMotionValue(0);
	const y = useMotionValue(0);
	const z = useMotionValue(0);
	const rotateX = useMotionValue(0);
	const rotateY = useMotionValue(0);
	const rotateZ = useMotionValue(0);
	const reducedMotion = useReducedMotion();

	let time = 0;

	function resetTransform() {
		x.set(0);
		y.set(0);
		z.set(0);
		rotateX.set(0);
		rotateY.set(0);
		rotateZ.set(0);
	}

	watch(
		() => reducedMotion.current,
		(shouldReduceMotion) => {
			if (shouldReduceMotion) {
				resetTransform();
			}
		}
	);

	useAnimationFrame(() => {
		if (reducedMotion.current) {
			return;
		}

		time += speed * 0.02;

		x.set(Math.sin(time * 0.7 + timeOffset) * amplitude[0]);
		y.set(Math.sin(time * 0.6 + timeOffset) * amplitude[1]);
		z.set(Math.sin(time * 0.5 + timeOffset) * amplitude[2]);

		rotateX.set(Math.sin(time * 0.5 + timeOffset) * rotationRange[0]);
		rotateY.set(Math.sin(time * 0.4 + timeOffset) * rotationRange[1]);
		rotateZ.set(Math.sin(time * 0.3 + timeOffset) * rotationRange[2]);
	});
</script>

<motion.div
	class={cn("will-change-transform", className)}
	style={{
		x,
		y,
		z,
		rotateX,
		rotateY,
		rotateZ,
		transformStyle: "preserve-3d",
	}}
	{...props}
>
	{@render children?.()}
</motion.div>

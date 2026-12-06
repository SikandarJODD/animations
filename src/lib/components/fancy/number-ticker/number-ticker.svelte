<script lang="ts">
	import { watch } from "runed";
	import { untrack } from "svelte";
	import type { ClassValue } from "svelte/elements";
	import {
		animate,
		motion,
		useCurrentMotionValue,
		useMotionValue,
		useTransform,
		type AnimationPlaybackControls,
		type MotionHTMLAttributes,
		type MotionProps,
		type ValueAnimationTransition,
	} from "motion-sv";

	import { cn } from "#lib/utils.js";

	type MotionSpanProps = Omit<
		MotionProps<"span"> & MotionHTMLAttributes<"span">,
		"animate" | "children" | "class" | "transition"
	>;

	interface NumberTickerProps extends MotionSpanProps {
		from?: number;
		target?: number;
		transition?: ValueAnimationTransition<number>;
		class?: ClassValue;
		onStart?: () => void;
		onComplete?: () => void;
		autoStart?: boolean;
	}

	let {
		from = 0,
		target = 100,
		transition = {
			duration: 3,
			type: "tween",
			ease: "easeInOut",
		},
		class: className,
		onStart,
		onComplete,
		autoStart = true,
		...props
	}: NumberTickerProps = $props();

	const count = useMotionValue(untrack(() => from));
	const rounded = useCurrentMotionValue(useTransform(count, (latest) => Math.round(latest)));
	let controls: AnimationPlaybackControls | undefined;

	export function startAnimation() {
		controls?.stop();
		onStart?.();
		count.set(from);

		controls = animate(count, target, {
			...transition,
			onComplete,
		});
	}

	watch(
		() => autoStart,
		(shouldStart) => {
			if (shouldStart) {
				startAnimation();
			}

			return () => controls?.stop();
		}
	);
</script>

<motion.span class={cn(className)} {...props}>{rounded.current}</motion.span>

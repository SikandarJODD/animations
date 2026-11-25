<script lang="ts">
	import {
		motion,
		useAnimationControls,
		type MotionHTMLAttributes,
		type MotionProps,
		type Transition,
	} from "motion-sv";
	import { watch } from "runed";
	import type { Snippet } from "svelte";
	import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

	import { cn } from "#lib/utils.js";

	type ElementType = keyof SvelteHTMLElements;
	type Direction = "left" | "right";
	type MotionElementProps = Omit<
		MotionProps<ElementType> & MotionHTMLAttributes<ElementType>,
		"as" | "children" | "class" | "transition"
	>;

	interface GoesOutComesInUnderlineProps extends MotionElementProps {
		children?: Snippet;
		as?: ElementType;
		direction?: Direction;
		class?: ClassValue;
		underlineHeightRatio?: number;
		underlinePaddingRatio?: number;
		transition?: Transition;
	}

	const defaultTransition: Transition = { duration: 0.5, ease: "easeOut" };

	let {
		children,
		as = "span",
		direction = "left",
		class: className,
		underlineHeightRatio = 0.1,
		underlinePaddingRatio = 0.01,
		transition = defaultTransition,
		...props
	}: GoesOutComesInUnderlineProps = $props();

	const controls = useAnimationControls();
	let blocked = $state(false);
	let element = $state<HTMLElement | null>(null);
	let MotionComponent = $derived(motion[as]);

	watch(
		[() => element, () => underlineHeightRatio, () => underlinePaddingRatio],
		([currentElement, heightRatio, paddingRatio]) => {
			if (!currentElement) return;

			const updateUnderlineStyles = () => {
				const fontSize = Number.parseFloat(getComputedStyle(currentElement).fontSize);
				if (Number.isNaN(fontSize)) return;

				currentElement.style.setProperty(
					"--underline-height",
					`${fontSize * heightRatio}px`
				);
				currentElement.style.setProperty(
					"--underline-padding",
					`${fontSize * paddingRatio}px`
				);
			};

			const resizeObserver = new ResizeObserver(updateUnderlineStyles);
			resizeObserver.observe(currentElement);
			updateUnderlineStyles();

			return () => resizeObserver.disconnect();
		}
	);

	async function animateUnderline() {
		if (blocked) return;

		blocked = true;

		await controls.start({
			width: 0,
			transition,
			transitionEnd: {
				left: direction === "left" ? "auto" : 0,
				right: direction === "left" ? 0 : "auto",
			},
		});

		await controls.start({
			width: "100%",
			transition,
			transitionEnd: {
				left: direction === "left" ? 0 : "auto",
				right: direction === "left" ? "auto" : 0,
			},
		});

		blocked = false;
	}
</script>

<MotionComponent
	bind:ref={element}
	class={cn("relative inline-block cursor-pointer", className)}
	onHoverStart={animateUnderline}
	{...props}
>
	<span>{@render children?.()}</span>
	<motion.span
		class={cn("absolute bg-current", direction === "left" ? "left-0" : "right-0")}
		style={{
			height: "var(--underline-height, 0px)",
			bottom: "calc(-1 * var(--underline-padding, 0px))",
			width: "100%",
			willChange: "width",
		}}
		animate={controls}
		aria-hidden="true"
	/>
</MotionComponent>

<script lang="ts">
	import {
		motion,
		type MotionHTMLAttributes,
		type MotionProps,
		type Transition,
		type Variants,
	} from "motion-sv";
	import { watch } from "runed";
	import type { Snippet } from "svelte";
	import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

	import { cn } from "#lib/utils.js";

	type ElementType = keyof SvelteHTMLElements;
	type MotionElementProps = Omit<
		MotionProps<ElementType> & MotionHTMLAttributes<ElementType>,
		"as" | "children" | "class" | "transition"
	>;

	interface CenterUnderlineProps extends MotionElementProps {
		children?: Snippet;
		as?: ElementType;
		class?: ClassValue;
		transition?: Transition;
		underlineHeightRatio?: number;
		underlinePaddingRatio?: number;
	}

	const defaultTransition: Transition = { duration: 0.25, ease: "easeInOut" };

	let {
		children,
		as = "span",
		class: className,
		transition = defaultTransition,
		underlineHeightRatio = 0.1,
		underlinePaddingRatio = 0.01,
		...props
	}: CenterUnderlineProps = $props();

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

	let underlineVariants = $derived.by(
		() =>
			({
				hidden: { width: 0, originX: 0.5 },
				visible: { width: "100%", transition },
			}) satisfies Variants
	);
</script>

<MotionComponent
	bind:ref={element}
	class={cn("relative inline-block cursor-pointer", className)}
	initial="hidden"
	whileHover="visible"
	{...props}
>
	<span>{@render children?.()}</span>
	<motion.span
		class="absolute left-1/2 -translate-x-1/2 bg-current"
		style={{
			height: "var(--underline-height, 0px)",
			bottom: "calc(-1 * var(--underline-padding, 0px))",
			willChange: "width",
		}}
		variants={underlineVariants}
		aria-hidden="true"
	/>
</MotionComponent>

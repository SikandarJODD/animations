<script lang="ts">
	import { motion, useReducedMotion, type Transition, type Variants } from "motion-sv";
	import { watch } from "runed";
	import type { Snippet } from "svelte";
	import type { ClassValue, HTMLAttributes, SvelteHTMLElements } from "svelte/elements";

	import { cn } from "#lib/utils.js";

	type ElementType = keyof SvelteHTMLElements;
	type StaggerFrom = "first" | "last" | "center" | number;

	interface BreathingTextProps extends HTMLAttributes<HTMLElement> {
		/** The content to be displayed and animated. */
		children?: Snippet;
		/** HTML tag to render the component as. */
		as?: ElementType;
		/** Initial font variation settings. */
		fromFontVariationSettings: string;
		/** Target font variation settings to animate to. */
		toFontVariationSettings: string;
		/** Animation transition configuration. */
		transition?: Transition;
		/** Duration of the stagger delay between letters, in seconds. */
		staggerDuration?: number;
		/** Direction or index from which to stagger the animation. */
		staggerFrom?: StaggerFrom;
		/** Delay between animation repeats, in seconds. */
		repeatDelay?: number;
		class?: ClassValue;
	}

	const defaultTransition: Transition = {
		duration: 1.5,
		ease: "easeInOut",
	};

	let {
		children,
		as = "span",
		fromFontVariationSettings,
		toFontVariationSettings,
		transition = defaultTransition,
		staggerDuration = 0.1,
		staggerFrom = "first",
		repeatDelay = 0.1,
		class: className,
		...props
	}: BreathingTextProps = $props();

	let contentProbe = $state<HTMLSpanElement | null>(null);
	let text = $state("");
	const reducedMotion = useReducedMotion();

	watch(
		() => contentProbe,
		(probe) => {
			if (!probe) {
				text = "";
				return;
			}

			const syncText = () => {
				text = probe.textContent ?? "";
			};

			syncText();

			const observer = new MutationObserver(syncText);
			observer.observe(probe, { childList: true, characterData: true, subtree: true });

			return () => observer.disconnect();
		}
	);

	let letters = $derived(Array.from(text));

	function getCustomIndex(index: number, total: number) {
		if (typeof staggerFrom === "number") {
			return Math.abs(index - staggerFrom);
		}

		switch (staggerFrom) {
			case "last":
				return total - 1 - index;
			case "center":
				return Math.abs(index - Math.floor(total / 2));
			case "first":
			default:
				return index;
		}
	}

	let letterVariants = $derived.by(
		() =>
			({
				initial: { fontVariationSettings: fromFontVariationSettings },
				animate: (index: number) => ({
					fontVariationSettings: toFontVariationSettings,
					transition: {
						...transition,
						repeat: Infinity,
						repeatType: "mirror",
						delay: index * staggerDuration,
						repeatDelay,
					},
				}),
				reduced: { fontVariationSettings: toFontVariationSettings },
			}) satisfies Variants
	);
</script>

<svelte:element
	this={as}
	class={cn(
		"relative after:pointer-events-none after:invisible after:absolute after:h-0 after:overflow-hidden after:font-black after:content-[attr(data-text)] after:select-none",
		className
	)}
	data-text={text}
	{...props}
>
	<span bind:this={contentProbe} class="sr-only">{@render children?.()}</span>

	{#each letters as letter, index (index)}
		<motion.span
			class="inline-block whitespace-pre"
			aria-hidden="true"
			variants={letterVariants}
			initial={reducedMotion.current ? "reduced" : "initial"}
			animate={reducedMotion.current ? "reduced" : "animate"}
			custom={getCustomIndex(index, letters.length)}
		>
			{letter}
		</motion.span>
	{/each}
</svelte:element>

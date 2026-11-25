<script lang="ts">
	import { motion, stagger, useAnimate, type AnimationOptions } from "motion-sv";
	import { Debounced, watch } from "runed";
	import type { ClassValue, HTMLAttributes } from "svelte/elements";

	import { cn } from "#lib/utils.js";

	interface VariableFontHoverByLetterProps extends HTMLAttributes<HTMLSpanElement> {
		label: string;
		fromFontVariationSettings?: string;
		toFontVariationSettings?: string;
		transition?: AnimationOptions;
		staggerDuration?: number;
		staggerFrom?: "first" | "last" | "center" | number;
		class?: ClassValue;
	}

	type MouseEnterEvent = Parameters<
		NonNullable<VariableFontHoverByLetterProps["onmouseenter"]>
	>[0];
	type MouseLeaveEvent = Parameters<
		NonNullable<VariableFontHoverByLetterProps["onmouseleave"]>
	>[0];

	let {
		label,
		fromFontVariationSettings = "'wght' 400, 'slnt' 0",
		toFontVariationSettings = "'wght' 900, 'slnt' -10",
		transition = {
			type: "spring",
			duration: 0.7,
		},
		staggerDuration = 0.03,
		staggerFrom = "first",
		class: className,
		onclick,
		onmouseenter,
		onmouseleave,
		...props
	}: VariableFontHoverByLetterProps = $props();

	let [scope, animate] = useAnimate();
	let isHovered = $state(false);
	let letters = $derived(label.split(""));
	const debouncedHover = new Debounced(() => isHovered, 100);

	function mergeTransition(baseTransition: AnimationOptions) {
		return {
			...baseTransition,
			delay: stagger(staggerDuration, { from: staggerFrom }),
		};
	}

	watch(
		() => debouncedHover.current,
		(hovered) => {
			animate(
				".letter",
				{
					fontVariationSettings: hovered
						? toFontVariationSettings
						: fromFontVariationSettings,
				},
				mergeTransition(transition)
			);
		},
		{ lazy: true }
	);

	function handleMouseEnter(event: MouseEnterEvent) {
		isHovered = true;
		onmouseenter?.(event);
	}

	function handleMouseLeave(event: MouseLeaveEvent) {
		isHovered = false;
		onmouseleave?.(event);
	}
</script>

<span
	bind:this={scope.current}
	class={cn(className)}
	{onclick}
	onmouseenter={handleMouseEnter}
	onmouseleave={handleMouseLeave}
	{...props}
>
	<span class="sr-only">{label}</span>

	{#each letters as letter, index (`${letter}-${index}`)}
		<motion.span
			class="letter inline-block whitespace-pre"
			style={{ fontVariationSettings: fromFontVariationSettings }}
			aria-hidden="true"
		>
			{letter}
		</motion.span>
	{/each}
</span>

<script lang="ts">
	import { motion, useAnimate, type AnimationOptions } from "motion-sv";
	import { watch } from "runed";
	import type { ClassValue, HTMLAttributes } from "svelte/elements";

	import { cn } from "#lib/utils.js";

	interface VariableFontHoverByRandomLetterProps extends HTMLAttributes<HTMLSpanElement> {
		label: string;
		fromFontVariationSettings?: string;
		toFontVariationSettings?: string;
		transition?: AnimationOptions;
		staggerDuration?: number;
		class?: ClassValue;
	}

	type MouseEnterEvent = Parameters<
		NonNullable<VariableFontHoverByRandomLetterProps["onmouseenter"]>
	>[0];
	type MouseLeaveEvent = Parameters<
		NonNullable<VariableFontHoverByRandomLetterProps["onmouseleave"]>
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
		class: className,
		onclick,
		onmouseenter,
		onmouseleave,
		...props
	}: VariableFontHoverByRandomLetterProps = $props();

	let [scope, animate] = useAnimate();
	let isHovered = $state(false);
	let letters = $derived(label.split(""));
	let shuffledIndices = $state<number[]>([]);

	function createShuffledIndices(length: number) {
		const indices = Array.from({ length }, (_, index) => index);

		for (let index = indices.length - 1; index > 0; index -= 1) {
			const randomIndex = Math.floor(Math.random() * (index + 1));
			[indices[index], indices[randomIndex]] = [indices[randomIndex], indices[index]];
		}

		return indices;
	}

	watch(
		() => label,
		(currentLabel) => {
			shuffledIndices = createShuffledIndices(currentLabel.length);
		}
	);

	watch(
		() => isHovered,
		(hovered) => {
			for (let index = 0; index < letters.length; index += 1) {
				animate(
					`.letter-${index}`,
					{
						fontVariationSettings: hovered
							? toFontVariationSettings
							: fromFontVariationSettings,
					},
					{
						...transition,
						delay: staggerDuration * (shuffledIndices[index] ?? index),
					}
				);
			}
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
			class={`letter-${index} inline-block whitespace-pre`}
			style={{ fontVariationSettings: fromFontVariationSettings }}
			aria-hidden="true"
		>
			{letter}
		</motion.span>
	{/each}
</span>

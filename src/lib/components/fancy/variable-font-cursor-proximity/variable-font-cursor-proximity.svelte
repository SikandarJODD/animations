<script lang="ts" module>
	import type { Snippet } from "svelte";
	import type { ClassValue, HTMLAttributes, SvelteHTMLElements } from "svelte/elements";

	type ElementType = keyof SvelteHTMLElements;

	export type VariableFontCursorProximityFalloff = "linear" | "exponential" | "gaussian";

	export interface VariableFontCursorProximityProps extends HTMLAttributes<HTMLElement> {
		/** The text content to display and animate. */
		children?: Snippet;
		/** HTML tag to render the component as. */
		as?: ElementType;
		/** Font variation settings used outside the proximity radius. */
		fromFontVariationSettings: string;
		/** Font variation settings used at the center of a letter. */
		toFontVariationSettings: string;
		/** Element whose bounds the pointer position is measured against. */
		containerRef: HTMLElement | SVGElement | null;
		/** Proximity radius in pixels. */
		radius?: number;
		/** Curve used to reduce the effect with distance. */
		falloff?: VariableFontCursorProximityFalloff;
		class?: ClassValue;
		/** Reference to the rendered root element. */
		ref?: HTMLElement | null;
	}
</script>

<script lang="ts">
	import { motion, useAnimationFrame, useReducedMotion } from "motion-sv";
	import { watch } from "runed";

	import { useMousePosition } from "#lib/hooks/use-mouse-position.svelte.js";
	import { cn } from "#lib/utils.js";

	interface FontVariationSetting {
		axis: string;
		fromValue: number;
		toValue: number;
	}

	let {
		children,
		as = "span",
		fromFontVariationSettings,
		toFontVariationSettings,
		containerRef,
		radius = 50,
		falloff = "linear",
		class: className,
		ref = $bindable(null),
		...props
	}: VariableFontCursorProximityProps = $props();

	let contentProbe = $state<HTMLSpanElement | null>(null);
	let text = $state("");
	let letterRefs: Array<HTMLSpanElement | null> = [];
	let interpolatedSettings: string[] = [];
	const mousePosition = useMousePosition(() => containerRef);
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

	function parseFontVariationSettings(settings: string) {
		return new Map(
			settings.split(",").flatMap((setting) => {
				const match = setting
					.trim()
					.match(/^['"]?([^'"\s]+)['"]?\s+(-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)$/i);

				if (!match) return [];

				const [, axis, rawValue] = match;
				const value = Number.parseFloat(rawValue);

				return Number.isFinite(value) ? [[axis, value] as const] : [];
			})
		);
	}

	let parsedSettings = $derived.by(() => {
		const fromSettings = parseFontVariationSettings(fromFontVariationSettings);
		const toSettings = parseFontVariationSettings(toFontVariationSettings);

		return Array.from(fromSettings, ([axis, fromValue]) => ({
			axis,
			fromValue,
			toValue: toSettings.get(axis) ?? fromValue,
		})) satisfies FontVariationSetting[];
	});

	let words = $derived.by(() => {
		let letterIndex = 0;

		return text.split(" ").map((word) => ({
			letters: Array.from(word).map((letter) => ({ letter, index: letterIndex++ })),
		}));
	});

	function calculateFalloff(distance: number) {
		const normalizedDistance = Math.min(Math.max(1 - distance / radius, 0), 1);

		switch (falloff) {
			case "exponential":
				return normalizedDistance ** 2;
			case "gaussian":
				return Math.exp(-((distance / (radius / 2)) ** 2) / 2);
			case "linear":
			default:
				return normalizedDistance;
		}
	}

	function applyFontVariationSetting(letter: HTMLSpanElement, index: number, setting: string) {
		if (interpolatedSettings[index] === setting) return;

		interpolatedSettings[index] = setting;
		letter.style.fontVariationSettings = setting;
	}

	useAnimationFrame(() => {
		if (!containerRef) return;

		const containerRect = containerRef.getBoundingClientRect();

		letterRefs.forEach((letter, index) => {
			if (!letter) return;

			if (reducedMotion.current) {
				applyFontVariationSetting(letter, index, fromFontVariationSettings);
				return;
			}

			const rect = letter.getBoundingClientRect();
			const letterCenterX = rect.left + rect.width / 2 - containerRect.left;
			const letterCenterY = rect.top + rect.height / 2 - containerRect.top;
			const distance = Math.hypot(
				letterCenterX - mousePosition.x,
				letterCenterY - mousePosition.y
			);

			if (distance >= radius) {
				applyFontVariationSetting(letter, index, fromFontVariationSettings);
				return;
			}

			const falloffValue = calculateFalloff(distance);
			const setting = parsedSettings
				.map(({ axis, fromValue, toValue }) => {
					const value = fromValue + (toValue - fromValue) * falloffValue;
					return `'${axis}' ${value}`;
				})
				.join(", ");

			applyFontVariationSetting(letter, index, setting);
		});
	});
</script>

<svelte:element this={as} bind:this={ref} class={cn(className)} data-text={text} {...props}>
	<span bind:this={contentProbe} class="sr-only">{@render children?.()}</span>

	{#each words as word, wordIndex (wordIndex)}
		<span class="inline-block whitespace-nowrap" aria-hidden="true">
			{#each word.letters as { letter, index } (index)}
				<motion.span
					bind:ref={letterRefs[index]}
					class="inline-block"
					style={{ fontVariationSettings: fromFontVariationSettings }}
				>
					{letter}
				</motion.span>
			{/each}

			{#if wordIndex < words.length - 1}
				<span class="inline-block">&nbsp;</span>
			{/if}
		</span>
	{/each}
</svelte:element>

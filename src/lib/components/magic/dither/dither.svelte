<script lang="ts">
	import { cn } from "#lib/utils.js";
	import { watch } from "runed";
	import { onMount } from "svelte";
	import { getColorStops } from "./dither-colors.js";
	import { createDitherController, type DitherStatus } from "./dither-controller.js";
	import { PALETTE_INTENSITY, resolveLayer } from "./dither-patterns.js";
	import type { DitherProps } from "./types.js";

	let {
		pattern = "horizon",
		src,
		shader,
		colors,
		matrix,
		dotSize = 1,
		intensity = PALETTE_INTENSITY,
		speed = 1,
		fps = 30,
		interactive = false,
		class: className,
		ref = $bindable(null),
		...props
	}: DitherProps = $props();

	let status = $state<DitherStatus>("pending");
	let controller = $state.raw<ReturnType<typeof createDitherController>>();
	const layer = $derived(resolveLayer(pattern, src, shader));
	const stops = $derived(getColorStops(colors, layer.palette));
	const dot = $derived(Number.isFinite(dotSize) ? Math.max(0, dotSize) : 1);
	const bayerMatrix = $derived(matrix ?? layer.palette?.matrix ?? 8);

	onMount(() => {
		if (!ref) return;
		const mounted = createDitherController(ref, (next) => (status = next));
		controller = mounted;
		return () => mounted.dispose();
	});

	watch(
		[
			() => controller,
			() => layer,
			() => stops,
			() => bayerMatrix,
			() => dot,
			() => intensity,
			() => speed,
			() => fps,
			() => interactive,
		],
		([current, source, stops, matrix, dotSize, intensity, speed, fps, interactive]) => {
			current?.update(source, { stops, matrix, dotSize, intensity, speed, fps, interactive });
		}
	);
</script>

<div
	{...props}
	bind:this={ref}
	aria-hidden="true"
	data-slot="dither"
	data-state={status === "dots" || status === "blank" ? "fallback" : status}
	class={cn("pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]", className)}
>
	{#if status === "dots"}
		<span
			class={["dither-fallback", { "dither-palette": layer.palette !== null }]}
			style:--dither-ground={stops[0]}
			style:--dither-dot-color={stops.at(-1)}
			style:--dither-spacing={`${3 * Math.max(1, dot)}px`}
			style:opacity={Math.min(1, intensity / (layer.palette ? PALETTE_INTENSITY : 1))}
		></span>
	{/if}
</div>

<style>
	div > :global(.dither-canvas) {
		position: absolute;
		inset: 0 auto auto 0;
		image-rendering: pixelated;
		opacity: 0;
		transition: opacity 700ms;
	}

	div > :global(.dither-canvas[data-ready]) {
		opacity: 1;
	}

	.dither-fallback {
		position: absolute;
		inset: 0;
		background-image: radial-gradient(var(--dither-dot-color) 0.6px, transparent 0.9px);
		background-size: var(--dither-spacing) var(--dither-spacing);
		mask-image: radial-gradient(ellipse at 50% 70%, black, transparent 75%);
	}

	.dither-palette {
		background-color: var(--dither-ground);
		mask-image: none;
	}

	@media (prefers-reduced-motion: reduce) {
		div > :global(.dither-canvas) {
			transition: none;
		}
	}
</style>

<script lang="ts">
	import { getComponentById } from "#lib/components/docs/registry/magic-ui.js";
	import { AnimatedGridPattern } from "#lib/components/magic/animated-grid-pattern/index.js";
	import { DotPattern } from "#lib/components/magic/dot-pattern/index.js";
	import { FlickeringGrid } from "#lib/components/magic/flickering-grid/index.js";
	import { GridPattern } from "#lib/components/magic/grid-pattern/index.js";
	import { HexagonPattern } from "#lib/components/magic/hexagon-pattern/index.js";
	import { NoiseTexture } from "#lib/components/magic/noise-texture/index.js";
	import type { Snippet } from "svelte";
	import LightRaysPreview from "../../../../../routes/magic/docs/components/light-rays/examples/preview.svelte";
	import RetroGridPreview from "../../../../../routes/magic/docs/components/retro-grid/examples/preview.svelte";
	import MagicShowcaseCard from "./magic-showcase-card.svelte";
</script>

{#snippet background(id: string, preview: Snippet, className?: string)}
	{@const item = getComponentById(id)}
	{#if item}
		<MagicShowcaseCard {item} children={preview} class={className} />
	{/if}
{/snippet}

{#snippet animatedGrid()}
	<AnimatedGridPattern
		width={28}
		height={28}
		numSquares={28}
		maxOpacity={0.28}
		class="mask-[radial-gradient(ellipse_at_center,black,transparent)]"
	/>
{/snippet}

{#snippet dots()}
	<DotPattern
		width={18}
		height={18}
		cx={9}
		cy={9}
		cr={1.8}
		class="text-foreground/65 mask-[radial-gradient(ellipse_at_center,black_30%,transparent_95%)]"
	/>
{/snippet}

{#snippet noise()}
	<div class="relative size-full bg-neutral-100 dark:bg-neutral-900">
		<NoiseTexture slope={0.24} octaves={4} />
	</div>
{/snippet}

{#snippet flicker()}
	<FlickeringGrid color="#6366f1" maxOpacity={0.4} flickerChance={0.12} />
{/snippet}

{#snippet rays()}
	<LightRaysPreview />
{/snippet}

{#snippet grid()}
	<GridPattern
		width={28}
		height={28}
		squares={[
			[2, 2],
			[3, 3],
			[6, 4],
			[7, 4],
			[8, 5],
		]}
	/>
{/snippet}

{#snippet hexagons()}
	<HexagonPattern
		radius={20}
		gap={2}
		hexagons={[
			[1, 1],
			[2, 2],
			[3, 2],
			[5, 3],
			[6, 4],
		]}
	/>
{/snippet}

{#snippet retro()}
	<RetroGridPreview />
{/snippet}

<div
	class="grid min-w-0 grid-cols-1 gap-3 @min-[40rem]/showcase:grid-cols-2 @min-[40rem]/showcase:gap-4 @min-[60rem]/showcase:grid-cols-3"
>
	{@render background("animated-grid-pattern", animatedGrid, "@min-[60rem]/showcase:col-span-2")}
	{@render background("dot-pattern", dots)}
	{@render background("noise-texture", noise)}
	{@render background("flickering-grid", flicker, "@min-[60rem]/showcase:col-span-2")}
	{@render background("light-rays", rays, "h-[30rem] @min-[60rem]/showcase:col-span-2")}
	{@render background("grid-pattern", grid, "h-[30rem]")}
	{@render background("hexagon-pattern", hexagons, "h-[30rem]")}
	{@render background("retro-grid", retro, "h-[30rem] @min-[60rem]/showcase:col-span-2")}
</div>

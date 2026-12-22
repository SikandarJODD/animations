<script lang="ts">
	import {
		getComponentById,
		magicUISidebarGroups,
		type MagicCategory,
		type MagicComponent,
	} from "#lib/components/docs/registry/magic-ui.js";
	import * as Frame from "#lib/components/ui/frame/index.js";
	import * as Tabs from "#lib/components/ui/tabs/index.js";
	import { cn } from "#lib/utils.js";
	import type { Snippet } from "svelte";
	import AnimatedBackgroundPreview from "../../../../../routes/magic/docs/components/animated-background/examples/animated-tabs-hover-example.svelte";
	import AnimatedShinyTextPreview from "../../../../../routes/magic/docs/components/animated-shiny-text/examples/preview.svelte";
	import BacklightPreview from "../../../../../routes/magic/docs/components/backlight/examples/backlight-svg-example.svelte";
	import FlowPreview from "../../../../../routes/magic/docs/components/flow/examples/simple.svelte";
	import GlyphMatrixPreview from "../../../../../routes/magic/docs/components/glyph-matrix/examples/preview.svelte";
	import HyperTextPreview from "../../../../../routes/magic/docs/components/hyper-text/examples/preview.svelte";
	import LensPreview from "../../../../../routes/magic/docs/components/lens/examples/preview.svelte";
	import MarqueePreview from "../../../../../routes/magic/docs/components/marquee/examples/preview.svelte";
	import RainbowButtonPreview from "../../../../../routes/magic/docs/components/rainbow-button/examples/preview.svelte";
	import RippleButtonPreview from "../../../../../routes/magic/docs/components/ripple-button/examples/preview.svelte";
	import ShimmerButtonPreview from "../../../../../routes/magic/docs/components/shimmer-button/examples/preview.svelte";
	import ShineBorderPreview from "../../../../../routes/magic/docs/components/shine-border/examples/preview.svelte";
	import AuroraTextPreview from "../examples/aurora-text-preview.svelte";
	import BorderBeamPreview from "../examples/border-beam-preview.svelte";
	import DiaTextRevealPreview from "../examples/dia-text-reveal-preview.svelte";
	import GlareHoverPreview from "../examples/glare-hover-preview.svelte";
	import LineShadowTextPreview from "../examples/line-shadow-text-preview.svelte";
	import MagicCardPreview from "../examples/magic-card-preview.svelte";
	import OrbitingCirclesPreview from "../examples/orbiting-circles-preview.svelte";
	import PixelImagePreview from "../examples/pixel-image-preview.svelte";
	import RipplePreview from "../examples/ripple-preview.svelte";
	import StripedPatternPreview from "../examples/striped-pattern-preview.svelte";
	import MagicBackgroundCards from "./magic-background-cards.svelte";
	import MagicShowcaseCard from "./magic-showcase-card.svelte";

	const previews = {
		"orbiting-circles": OrbitingCirclesPreview,
		"glyph-matrix": GlyphMatrixPreview,
		"animated-background": AnimatedBackgroundPreview,
		"dia-text-reveal": DiaTextRevealPreview,
		"aurora-text": AuroraTextPreview,
		"animated-shiny-text": AnimatedShinyTextPreview,
		"hyper-text": HyperTextPreview,
		"line-shadow-text": LineShadowTextPreview,
		"border-beam": BorderBeamPreview,
		"shine-border": ShineBorderPreview,
		"magic-card": MagicCardPreview,
		"glare-hover": GlareHoverPreview,
		backlight: BacklightPreview,
		"pixel-image": PixelImagePreview,
		flow: FlowPreview,
		marquee: MarqueePreview,
		lens: LensPreview,
		"striped-pattern": StripedPatternPreview,
		ripple: RipplePreview,
		"rainbow-button": RainbowButtonPreview,
		"ripple-button": RippleButtonPreview,
		"shimmer-button": ShimmerButtonPreview,
	};
	const featuredTabs: MagicCategory[] = [
		"Components",
		"Text Animations",
		"Special Effects",
		"Buttons",
		"Backgrounds",
		"Other",
	];
	const catalogGroups = magicUISidebarGroups.filter(
		({ title }) => !featuredTabs.includes(title),
	);
	const tabs = [
		"All",
		"Components",
		"Text Animations",
		"Special Effects",
		...catalogGroups.map(({ title }) => title),
		"Buttons",
		"Backgrounds",
		"Other",
	];
	const flowCardClass = "h-80 sm:col-span-2 lg:h-[32rem] max-sm:[&_[data-testid=flow-contents]_ul]:gap-6";
	const lensCardClass =
		"h-[32rem] sm:col-span-2 lg:col-span-1 [&_[data-slot=frame-panel]]:px-4 [&_[data-slot=card]]:w-full [&_[data-slot=card-footer]]:flex-wrap [&_img]:h-52 [&_img]:w-full [&_img]:object-cover";

	function remainingItems(category: MagicCategory) {
		return magicUISidebarGroups
			.find(({ title }) => title === category)
			?.items.filter(({ id }) => !Object.hasOwn(previews, id)) ?? [];
	}
</script>

{#snippet card(id: keyof typeof previews, className?: string)}
	{@const item = getComponentById(id)}
	{#if item}
		<MagicShowcaseCard {item} preview={previews[id]} class={className} />
	{/if}
{/snippet}

{#snippet panel(title: string, className: string, content: Snippet)}
	<Tabs.Content value={title}>
		<Frame.Panel
			class={cn("border-none p-px shadow-none outline-none before:shadow-none!", className)}
		>
			{@render content()}
		</Frame.Panel>
	</Tabs.Content>
{/snippet}

{#snippet catalog(items: MagicComponent[], className?: string)}
	<div class={cn("gap-2 sm:columns-2 lg:columns-3", className)}>
		{#each items as item (item.id)}
			<MagicShowcaseCard {item} class="mb-2 break-inside-avoid" />
		{/each}
	</div>
{/snippet}

{#snippet patternCards()}
	<div class="col-span-full grid gap-2 sm:grid-cols-2">
		{@render card("striped-pattern", "h-[22rem]")}
		{@render card("ripple", "h-[22rem]")}
	</div>
{/snippet}

<section id="showcase" class="px-1" aria-label="magic component showcase">
	<Frame.Root class="dark:bg-background min-h-[calc(100vh-3.8rem)] border bg-white p-1.5">
		<Tabs.Root value="All" class="gap-1">
			<Tabs.List
				aria-label="component categories"
				class="w-full flex-wrap justify-start gap-1 bg-transparent p-0 group-data-horizontal/tabs:h-auto"
			>
				{#each tabs as title (title)}
					<Tabs.Trigger
						value={title}
						class="dark:data-active:bg-secondary hover:bg-secondary h-8 flex-none cursor-pointer rounded-full border-none px-3 text-[13px]! capitalize data-active:bg-neutral-200/60"
					>
						{title}
					</Tabs.Trigger>
				{/each}
			</Tabs.List>

			{#snippet allCards()}
				{@render card("orbiting-circles", "lg:row-span-2 lg:h-auto")}
				{@render card("dia-text-reveal", "lg:h-auto")}
				{@render card("aurora-text", "lg:h-auto")}
				{@render card("glyph-matrix", "lg:row-span-2 lg:h-auto")}
				{@render card("animated-background", "lg:h-auto")}
				{@render card("hyper-text", "lg:h-auto")}
				{@render card("animated-shiny-text", "sm:col-span-2 lg:col-span-1 lg:h-auto")}
				{@render card("border-beam", "h-88 sm:col-span-2 lg:h-96")}
				{@render card("shine-border", "h-104 sm:col-span-2 lg:col-span-1 lg:h-96 [&_[data-slot=frame-panel]]:px-4")}
				{@render card("magic-card", "h-88 sm:col-span-2 lg:h-96")}
				{@render card("glare-hover", "lg:h-auto")}
				{@render card("line-shadow-text", "lg:h-auto")}
				{@render card("pixel-image", "h-80 lg:col-span-2 lg:row-span-2 lg:h-auto")}
				{@render card("backlight", "lg:h-auto")}
				<div class="col-span-full grid items-start gap-2 sm:grid-cols-2 lg:grid-cols-3">
					{@render card("flow", flowCardClass)}
					{@render card("lens", lensCardClass)}
					{@render card("marquee", "h-80 sm:col-span-full")}
					{@render patternCards()}
				</div>
			{/snippet}
			{@render panel("All", "grid gap-2 sm:grid-cols-2 lg:auto-rows-[minmax(13rem,auto)] lg:grid-cols-3", allCards)}

			{#snippet componentCards()}
				{@render card("orbiting-circles", "sm:row-span-2 sm:h-auto lg:col-span-2")}
				{@render card("glyph-matrix", "sm:h-52")}
				{@render card("animated-background", "sm:h-52")}
				{@render card("flow", flowCardClass)}
				{@render card("lens", lensCardClass)}
				{@render card("marquee", "h-80 sm:col-span-full")}
			{/snippet}
			{@render panel("Components", "grid gap-2 sm:grid-cols-2 lg:grid-cols-3", componentCards)}

			{#snippet textCards()}
				{@render card("dia-text-reveal", "lg:col-span-2")}
				{@render card("aurora-text")}
				{@render card("animated-shiny-text", "lg:h-52")}
				{@render card("hyper-text", "lg:h-52")}
				{@render card("line-shadow-text", "sm:col-span-2 lg:col-span-1 lg:h-52")}
				{@render catalog(remainingItems("Text Animations"), "col-span-full")}
			{/snippet}
			{@render panel("Text Animations", "grid gap-2 sm:grid-cols-2 lg:grid-cols-3", textCards)}

			{#snippet specialEffectCards()}
				{@render card("border-beam", "h-88 sm:col-span-2 lg:h-96")}
				{@render card("shine-border", "h-104 sm:col-span-2 lg:col-span-1 lg:h-96 [&_[data-slot=frame-panel]]:px-4")}
				{@render card("magic-card", "h-88 sm:col-span-2 lg:h-96")}
				{@render card("glare-hover", "h-56 sm:col-span-2 lg:col-span-1 lg:h-auto")}
				{@render catalog(remainingItems("Special Effects"), "col-span-full")}
			{/snippet}
			{@render panel("Special Effects", "grid gap-2 sm:grid-cols-2 lg:grid-cols-3", specialEffectCards)}

			{#snippet otherCards()}
				{@render card("pixel-image", "h-80 sm:col-span-2 sm:h-[26rem]")}
				{@render card("backlight", "h-52 sm:h-auto")}
				{@render catalog(remainingItems("Other"), "col-span-full")}
			{/snippet}
			{@render panel("Other", "grid gap-2 sm:grid-cols-3", otherCards)}

			{#snippet buttonCards()}
				{@render card("rainbow-button", "h-52")}
				{@render card("ripple-button", "h-52")}
				{@render card("shimmer-button", "h-52")}
			{/snippet}
			{@render panel("Buttons", "grid gap-2 sm:grid-cols-2 lg:grid-cols-3", buttonCards)}

			{#snippet backgroundCards()}
				{@render patternCards()}
				<MagicBackgroundCards />
			{/snippet}
			{@render panel("Backgrounds", "grid gap-2", backgroundCards)}

			{#each catalogGroups as { title, items } (title)}
				{#snippet catalogCards()}
					{@render catalog(items)}
				{/snippet}
				{@render panel(title, "", catalogCards)}
			{/each}
		</Tabs.Root>
	</Frame.Root>
</section>

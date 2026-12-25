<script lang="ts">
	import { getComponentById } from "#lib/components/docs/registry/magic-ui.js";
	import * as Frame from "#lib/components/ui/frame/index.js";
	import * as Tabs from "#lib/components/ui/tabs/index.js";
	import { cn } from "#lib/utils.js";
	import type { Snippet } from "svelte";
	import AnimatedBackgroundPreview from "../../../../../routes/magic/docs/components/animated-background/examples/animated-tabs-hover-example.svelte";
	import AnimatedBeamPreview from "../../../../../routes/magic/docs/components/animated-beam/examples/animated-beam-publish.svelte";
	import AnimatedCircularProgressBarPreview from "../../../../../routes/magic/docs/components/animated-circular-progress-bar/examples/preview.svelte";
	import AnimatedGradientTextPreview from "../../../../../routes/magic/docs/components/animated-gradient-text/examples/custom-speed.svelte";
	import AnimatedShinyTextPreview from "../../../../../routes/magic/docs/components/animated-shiny-text/examples/preview.svelte";
	import AnimatedThemeTogglerPreview from "../../../../../routes/magic/docs/components/animated-theme-toggler/examples/preview.svelte";
	import BacklightPreview from "../../../../../routes/magic/docs/components/backlight/examples/backlight-svg-example.svelte";
	import DitherPointerGlowPreview from "../../../../../routes/magic/docs/components/dither/examples/mouse-interaction.svelte";
	import FlowPreview from "../../../../../routes/magic/docs/components/flow/examples/simple.svelte";
	import GlyphMatrixPreview from "../../../../../routes/magic/docs/components/glyph-matrix/examples/preview.svelte";
	import HyperTextPreview from "../../../../../routes/magic/docs/components/hyper-text/examples/preview.svelte";
	import LensPreview from "../../../../../routes/magic/docs/components/lens/examples/preview.svelte";
	import MarqueePreview from "../../../../../routes/magic/docs/components/marquee/examples/preview.svelte";
	import MeteorsPreview from "../../../../../routes/magic/docs/components/meteors/examples/preview.svelte";
	import NumberTickerPreview from "../../../../../routes/magic/docs/components/number-ticker/examples/preview.svelte";
	import PulsatingButtonPreview from "../../../../../routes/magic/docs/components/pulsating-button/examples/preview.svelte";
	import RainbowButtonPreview from "../../../../../routes/magic/docs/components/rainbow-button/examples/preview.svelte";
	import RippleButtonPreview from "../../../../../routes/magic/docs/components/ripple-button/examples/preview.svelte";
	import ShimmerButtonPreview from "../../../../../routes/magic/docs/components/shimmer-button/examples/preview.svelte";
	import ShineBorderPreview from "../../../../../routes/magic/docs/components/shine-border/examples/preview.svelte";
	import SparklesTextPreview from "../../../../../routes/magic/docs/components/sparkles-text/examples/preview.svelte";
	import TextAnimatePreview from "../../../../../routes/magic/docs/components/text-animate/examples/slide-up-word.svelte";
	import TypingAnimationPreview from "../../../../../routes/magic/docs/components/typing-animation/examples/typing-animation-multiple-words-with-logo.svelte";
	import VideoTextPreview from "../../../../../routes/magic/docs/components/video-text/examples/preview.svelte";
	import { ShowcaseBadge } from "../../showcase/showcase-badge.js";
	import AuroraTextPreview from "../examples/aurora-text-preview.svelte";
	import BorderBeamPreview from "../examples/border-beam-preview.svelte";
	import DiaTextRevealPreview from "../examples/dia-text-reveal-preview.svelte";
	import DitherShaderPreview from "../examples/dither-shader-preview.svelte";
	import DitherTextMaskPreview from "../examples/dither-text-mask-preview.svelte";
	import GlareHoverPreview from "../examples/glare-hover-preview.svelte";
	import LineShadowTextPreview from "../examples/line-shadow-text-preview.svelte";
	import MagicCardPreview from "../examples/magic-card-preview.svelte";
	import MorphingTextPreview from "../examples/morphing-text-preview.svelte";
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
		"animated-gradient-text": AnimatedGradientTextPreview,
		"sparkles-text": SparklesTextPreview,
		"video-text": VideoTextPreview,
		"text-animate": TextAnimatePreview,
		"morphing-text": MorphingTextPreview,
		"border-beam": BorderBeamPreview,
		"shine-border": ShineBorderPreview,
		"magic-card": MagicCardPreview,
		"glare-hover": GlareHoverPreview,
		"animated-beam": AnimatedBeamPreview,
		"animated-theme-toggler": AnimatedThemeTogglerPreview,
		meteors: MeteorsPreview,
		"animated-circular-progress-bar": AnimatedCircularProgressBarPreview,
		"pulsating-button": PulsatingButtonPreview,
		"typing-animation": TypingAnimationPreview,
		dither: DitherTextMaskPreview,
		"dither-shader": DitherShaderPreview,
		"number-ticker": NumberTickerPreview,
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
	const tabs = [
		"All",
		"Components",
		"Text Animations",
		"Special Effects",
		"Buttons",
		"Backgrounds",
		"Other",
	];
	const showcaseGrid = "@min-[40rem]/showcase:grid-cols-2 @min-[60rem]/showcase:grid-cols-3";
	const showcaseGap = "gap-3 @min-[40rem]/showcase:gap-4";
	const tallCardClass = "h-auto min-h-80 @min-[60rem]/showcase:min-h-88";
	const fillPreviewClass = "[&_[data-slot=frame-panel]>div>div]:h-full!";
	const flowPreviewClass =
		"[&_[data-slot=frame-panel]>div>div]:px-2! [&_[data-testid=flow-contents]_ul]:gap-3 @min-[24rem]/preview:[&_[data-testid=flow-contents]_ul]:gap-16";
	const lensCardClass =
		"h-auto min-h-[32rem] @min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:col-span-1 @min-[60rem]/showcase:min-h-[38rem] [&_[data-slot=frame-panel]]:p-4 [&_[data-slot=card]]:w-full [&_[data-slot=card-footer]]:flex-wrap [&_[data-slot=card-footer]]:gap-2 [&_[data-slot=card-footer]]:space-x-0 [&_img]:aspect-[4/3] [&_img]:min-h-48 [&_img]:max-h-68 [&_img]:w-full [&_img]:object-cover";
	const marqueeCardClass =
		"h-auto min-h-[27rem] @min-[60rem]/showcase:min-h-[34rem] [&_[data-slot=frame-panel]>div>div]:gap-4";
	const shineBorderCardClass =
		"h-auto min-h-[28rem] @min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:col-span-1 [&_[data-slot=frame-panel]]:p-6";
	const animatedBackgroundClass =
		"[&_[data-slot=frame-panel]>div>div]:flex-wrap [&_[data-slot=frame-panel]>div>div]:justify-center";
</script>

{#snippet card(id: keyof typeof previews, className?: string, badge?: ShowcaseBadge)}
	{@const item = getComponentById(id)}
	{#if item}
		<MagicShowcaseCard {item} preview={previews[id]} class={className} {badge} />
	{/if}
{/snippet}

{#snippet panel(title: string, className: string, content: Snippet)}
	<Tabs.Content value={title} class="min-w-0">
		<Frame.Panel
			class={cn(
				"grid min-w-0 grid-cols-1 border-none p-px shadow-none outline-none before:shadow-none!",
				showcaseGap,
				className
			)}
		>
			{@render content()}
		</Frame.Panel>
	</Tabs.Content>
{/snippet}

{#snippet patternCards()}
	{@const patternHeight = "h-104 @min-[40rem]/showcase:h-[31rem]"}
	<div
		class={cn(
			"col-span-full grid min-w-0 grid-cols-1 @min-[40rem]/showcase:grid-cols-2",
			showcaseGap
		)}
	>
		{@render card("striped-pattern", patternHeight)}
		{@render card("ripple", patternHeight)}
	</div>
{/snippet}

{#snippet allCards()}
	{@render card(
		"orbiting-circles",
		"@min-[60rem]/showcase:row-span-2 @min-[60rem]/showcase:h-auto"
	)}
	{@render card("dia-text-reveal", "@min-[60rem]/showcase:h-auto")}
	{@render card("aurora-text", "@min-[60rem]/showcase:h-auto")}
	{@render card(
		"glyph-matrix",
		cn("@min-[60rem]/showcase:row-span-2 @min-[60rem]/showcase:h-auto", fillPreviewClass)
	)}
	<div class={cn("grid min-w-0", showcaseGap)}>
		{@render card("dither", "h-68", ShowcaseBadge.New)}
		{@render card("animated-background", cn("h-40", animatedBackgroundClass))}
	</div>
	{@render card("hyper-text", "@min-[40rem]/showcase:h-auto")}
	{@render card(
		"animated-shiny-text",
		"@min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:col-span-1 @min-[60rem]/showcase:h-auto"
	)}
	{@render card(
		"border-beam",
		"h-88 @min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:h-auto @min-[60rem]/showcase:min-h-96"
	)}
	{@render card("shine-border", shineBorderCardClass)}
	{@render card("magic-card", "h-88 @min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:h-96")}
	{@render card("glare-hover", "@min-[60rem]/showcase:h-auto")}
	{@render card("line-shadow-text", tallCardClass)}
	{@render card(
		"pixel-image",
		"h-80 @min-[60rem]/showcase:col-span-2 @min-[60rem]/showcase:row-span-2 @min-[60rem]/showcase:h-auto"
	)}
	{@render card("backlight", tallCardClass)}
	<div class={cn("col-span-full grid min-w-0 grid-cols-1", showcaseGrid, showcaseGap)}>
		{@render card(
			"flow",
			cn(
				"h-80 @min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:h-auto",
				flowPreviewClass
			)
		)}
		{@render card("lens", lensCardClass)}
		{@render card("marquee", cn(marqueeCardClass, "col-span-full"))}
		{@render patternCards()}
	</div>
{/snippet}

{#snippet componentCards()}
	{@render card("orbiting-circles", "h-80 @min-[40rem]/showcase:col-span-2")}
	{@render card(
		"glyph-matrix",
		cn(
			"h-80 @min-[60rem]/showcase:col-start-3 @min-[60rem]/showcase:row-start-1 @min-[60rem]/showcase:row-span-2 @min-[60rem]/showcase:h-auto @min-[60rem]/showcase:min-h-0",
			fillPreviewClass
		)
	)}
	{@render card("flow", cn("h-80", flowPreviewClass))}
	{@render card(
		"animated-background",
		cn(
			"h-64 @min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:col-span-1 @min-[60rem]/showcase:h-80",
			animatedBackgroundClass
		)
	)}
	{@render card("lens", lensCardClass)}
	{@render card("marquee", cn(marqueeCardClass, "@min-[40rem]/showcase:col-span-2"))}
{/snippet}

{#snippet textCards()}
	{@render card("dia-text-reveal", "@min-[60rem]/showcase:col-span-2")}
	{@render card("aurora-text")}
	{@render card("animated-shiny-text", "@min-[60rem]/showcase:h-52")}
	{@render card("hyper-text", "@min-[60rem]/showcase:h-52")}
	{@render card(
		"line-shadow-text",
		cn(tallCardClass, "@min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:col-span-1")
	)}
	{@render card("animated-gradient-text", "h-80 @min-[60rem]/showcase:col-span-2")}
	{@render card(
		"sparkles-text",
		"h-80 text-center [&_[data-slot=frame-panel]>div>div]:px-3 [&_[data-slot=frame-panel]>div>div]:text-[clamp(1.5rem,10cqw,2.25rem)]"
	)}
	{@render card(
		"video-text",
		"h-80 @min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:row-span-2 @min-[60rem]/showcase:h-full [&_[data-slot=frame-panel]>div>div]:h-full"
	)}
	{@render card("text-animate", "h-56")}
	{@render card("morphing-text", "h-56")}
{/snippet}

{#snippet specialEffectCards()}
	{@render card(
		"border-beam",
		"h-88 @min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:h-auto"
	)}
	{@render card("shine-border", cn(shineBorderCardClass, "min-h-[30rem]"))}
	{@render card("magic-card", "h-88 @min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:h-96")}
	{@render card(
		"glare-hover",
		"h-56 @min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:col-span-1 @min-[60rem]/showcase:h-auto"
	)}
	{@render card("animated-beam", "h-88 @min-[40rem]/showcase:col-span-2")}
	{@render card(
		"animated-theme-toggler",
		"h-64 @min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:col-span-1 @min-[60rem]/showcase:h-88 [&_button]:grid [&_button]:size-14 [&_button]:cursor-pointer [&_button]:place-items-center [&_button]:rounded-full [&_button]:border [&_button]:bg-muted"
	)}
	{@render card(
		"meteors",
		"h-96 @min-[40rem]/showcase:col-span-full [&_[data-slot=frame-panel]>div>div]:h-full [&_[data-slot=frame-panel]>div>div]:max-w-none [&_[data-slot=frame-panel]>div>div]:border-0"
	)}
{/snippet}

{#snippet otherCards()}
	{@render card(
		"dither-shader",
		"h-88 @min-[40rem]/showcase:col-span-2 @min-[60rem]/showcase:row-span-2 @min-[60rem]/showcase:h-full"
	)}
	{@render card("animated-circular-progress-bar", "h-80")}
	{@render card("pulsating-button", "h-64 @min-[40rem]/showcase:h-80 @min-[60rem]/showcase:h-64")}
	{@render card("typing-animation", "h-72 @min-[60rem]/showcase:col-span-2")}
	{@render card(
		"number-ticker",
		"h-72 [&_[data-slot=frame-panel]>div>span]:text-[clamp(3rem,25cqw,6rem)]"
	)}
{/snippet}

{#snippet buttonCards()}
	{@render card("rainbow-button", "h-52")}
	{@render card("ripple-button", "h-52")}
	{@render card("shimmer-button", "h-52")}
{/snippet}

{#snippet backgroundCards()}
	{@const dither = getComponentById("dither")}
	{#if dither}
		<MagicShowcaseCard
			item={dither}
			preview={DitherPointerGlowPreview}
			class={cn("h-80 @min-[40rem]/showcase:h-104", fillPreviewClass)}
			badge={ShowcaseBadge.New}
		/>
	{/if}
	{@render patternCards()}
	<MagicBackgroundCards />
{/snippet}

<section id="showcase" class="@container/showcase px-1" aria-label="Magic component showcase">
	<Frame.Root
		class="dark:bg-background min-h-[calc(100svh-3.8rem)] border bg-white p-1 @min-[40rem]/showcase:p-1.5"
	>
		<Tabs.Root value="All" class="min-w-0 gap-1.5">
			<Tabs.List
				aria-label="Component categories"
				class="w-full flex-wrap justify-start gap-1 bg-transparent p-0 group-data-horizontal/tabs:h-auto"
			>
				{#each tabs as title (title)}
					<Tabs.Trigger
						value={title}
						class="dark:data-active:bg-secondary hover:bg-secondary dark:border-secondary dark:data-active:border-secondary! h-auto min-h-9 max-w-full flex-none cursor-pointer rounded-full border border-neutral-200 px-2.5 text-[13px]! whitespace-normal data-active:bg-neutral-200/60 @min-[40rem]/showcase:min-h-8 @min-[40rem]/showcase:px-3"
					>
						{title}
					</Tabs.Trigger>
				{/each}
			</Tabs.List>

			{@render panel(
				"All",
				cn(showcaseGrid, "@min-[60rem]/showcase:auto-rows-[minmax(13rem,auto)]"),
				allCards
			)}

			{@render panel(
				"Components",
				cn(showcaseGrid, "@min-[60rem]/showcase:grid-rows-[20rem_20rem_auto]"),
				componentCards
			)}

			{@render panel("Text Animations", showcaseGrid, textCards)}

			{@render panel("Special Effects", showcaseGrid, specialEffectCards)}

			{@render panel("Other", showcaseGrid, otherCards)}
			{@render panel("Buttons", showcaseGrid, buttonCards)}

			{@render panel("Backgrounds", "", backgroundCards)}
		</Tabs.Root>
	</Frame.Root>
</section>

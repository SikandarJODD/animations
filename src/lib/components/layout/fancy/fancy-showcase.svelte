<script lang="ts">
	import FancyShowcaseCard from "./fancy-showcase-card.svelte";
	import AnimatedGradientPreview from "../../../../routes/fancy/animated-gradient-svg/examples/preview.svelte";
	import BoxCarouselPreview from "../../../../routes/fancy/box-carousel/examples/preview.svelte";
	import BreathingTextPreview from "../../../../routes/fancy/breathing-text/examples/preview.svelte";
	import CirclingElementsPreview from "../../../../routes/fancy/circling-elements/examples/preview.svelte";
	import CursorAttractorPreview from "../../../../routes/fancy/cursor-attractor-and-gravity/examples/preview.svelte";
	import DragElementsPreview from "../../../../routes/fancy/drag-elements/examples/preview.svelte";
	import FloatPreview from "../../../../routes/fancy/float/examples/preview.svelte";
	import GooeyFilterPreview from "../../../../routes/fancy/gooey-svg-filter/examples/preview.svelte";
	import ImageTrailPreview from "../../../../routes/fancy/image-trail/examples/preview.svelte";
	import Letter3DSwapPreview from "../../../../routes/fancy/letter-3d-swap/examples/preview.svelte";
	import LetterSwapPreview from "../../../../routes/fancy/letter-swap/examples/preview.svelte";
	import LetterSwapPingPongPreview from "../../../../routes/fancy/letter-swap-ping-pong/examples/preview.svelte";
	import MediaBetweenTextPreview from "../../../../routes/fancy/media-between-text/examples/preview.svelte";
	import NumberTickerPreview from "../../../../routes/fancy/number-ticker/examples/preview.svelte";
	import ParallaxFloatingPreview from "../../../../routes/fancy/parallax-floating/examples/preview.svelte";
	import PixelateFilterPreview from "../../../../routes/fancy/pixelate-svg-filter/examples/preview.svelte";
	import PixelTrailPreview from "../../../../routes/fancy/pixel-trail/examples/preview.svelte";
	import RandomLetterSwapPreview from "../../../../routes/fancy/random-letter-swap/examples/preview.svelte";
	import RandomLetterSwapPingPongPreview from "../../../../routes/fancy/random-letter-swap-ping-pong/examples/preview.svelte";
	import ScrambleHoverPreview from "../../../../routes/fancy/scramble-hover/examples/preview.svelte";
	import ScrambleInPreview from "../../../../routes/fancy/scramble-in/examples/preview.svelte";
	import ScrollAndSwapPreview from "../../../../routes/fancy/scroll-and-swap/examples/preview.svelte";
	import StackingCardsPreview from "../../../../routes/fancy/stacking-cards/examples/preview.svelte";
	import TextAlongPathPreview from "../../../../routes/fancy/text-along-path/examples/preview.svelte";
	import TextHighlighterPreview from "../../../../routes/fancy/text-highlighter/examples/preview.svelte";
	import TypewriterPreview from "../../../../routes/fancy/typewriter/examples/preview.svelte";
	import UnderlineAnimationPreview from "../../../../routes/fancy/underline-animation/examples/preview.svelte";
	import UnderlineToBackgroundPreview from "../../../../routes/fancy/underline-to-background/examples/preview.svelte";
	import VariableFontAndCursorPreview from "../../../../routes/fancy/variable-font-and-cursor/examples/preview.svelte";
	import VariableFontProximityPreview from "../../../../routes/fancy/variable-font-cursor-proximity/examples/preview.svelte";
	import VerticalCutRevealPreview from "../../../../routes/fancy/vertical-cut-reveal/examples/preview.svelte";
</script>

<section
	id="showcase"
	class="w-full min-w-0 overflow-hidden columns-1 gap-4 md:columns-2"
>
	<FancyShowcaseCard
		title="Parallax floating"
		href="/fancy/parallax-floating"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<ParallaxFloatingPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Media between text"
		href="/fancy/media-between-text"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
		previewClass="grid min-h-64 place-items-center px-6"
	>
		<MediaBetweenTextPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Cursor attractor and gravity"
		href="/fancy/cursor-attractor-and-gravity"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<CursorAttractorPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Animated gradient SVG"
		href="/fancy/animated-gradient-svg"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<AnimatedGradientPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Float"
		href="/fancy/float"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<FloatPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Text along path"
		href="/fancy/text-along-path"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<TextAlongPathPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Box carousel"
		href="/fancy/box-carousel"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<BoxCarouselPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Letter 3D swap"
		href="/fancy/letter-3d-swap"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
		previewClass="grid min-h-72 place-items-center p-6"
	>
		<Letter3DSwapPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Image trail"
		href="/fancy/image-trail"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<ImageTrailPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Pixelate SVG filter"
		href="/fancy/pixelate-svg-filter"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
		previewClass="grid min-h-72 place-items-center p-6"
	>
		<PixelateFilterPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Drag elements"
		href="/fancy/drag-elements"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<DragElementsPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Text highlighter"
		href="/fancy/text-highlighter"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<TextHighlighterPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Circling elements"
		href="/fancy/circling-elements"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<CirclingElementsPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Pixel trail"
		href="/fancy/pixel-trail"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<PixelTrailPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Gooey SVG filter"
		href="/fancy/gooey-svg-filter"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<GooeyFilterPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Vertical cut reveal"
		href="/fancy/vertical-cut-reveal"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<VerticalCutRevealPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Stacking cards"
		href="/fancy/stacking-cards"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<StackingCardsPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Variable font cursor proximity"
		href="/fancy/variable-font-cursor-proximity"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<VariableFontProximityPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Scroll and swap"
		href="/fancy/scroll-and-swap"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<ScrollAndSwapPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Underline to background"
		href="/fancy/underline-to-background"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<UnderlineToBackgroundPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Typewriter"
		href="/fancy/typewriter"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<TypewriterPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Variable font and cursor"
		href="/fancy/variable-font-and-cursor"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<VariableFontAndCursorPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Random letter swap"
		href="/fancy/random-letter-swap"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<RandomLetterSwapPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Random letter swap ping pong"
		href="/fancy/random-letter-swap-ping-pong"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<RandomLetterSwapPingPongPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Scramble hover"
		href="/fancy/scramble-hover"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<ScrambleHoverPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Scramble in"
		href="/fancy/scramble-in"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<ScrambleInPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Underline animation"
		href="/fancy/underline-animation"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<UnderlineAnimationPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Number ticker"
		href="/fancy/number-ticker"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<NumberTickerPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Breathing text"
		href="/fancy/breathing-text"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<BreathingTextPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Letter swap"
		href="/fancy/letter-swap"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<LetterSwapPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Letter swap ping pong"
		href="/fancy/letter-swap-ping-pong"
		class="mb-4 inline-block w-full break-inside-avoid align-top"
	>
		<LetterSwapPingPongPreview />
	</FancyShowcaseCard>
</section>

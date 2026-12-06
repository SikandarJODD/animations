<script lang="ts">
	import FancyShowcaseCard from "./fancy-showcase-card.svelte";
	import BoxCarouselPreview from "../../../../routes/fancy/box-carousel/examples/preview.svelte";
	import CirclingElementsPreview from "../../../../routes/fancy/circling-elements/examples/preview.svelte";
	import CursorAttractorPreview from "../../../../routes/fancy/cursor-attractor-and-gravity/examples/preview.svelte";
	import DragElementsPreview from "../../../../routes/fancy/drag-elements/examples/preview.svelte";
	import FloatPreview from "../../../../routes/fancy/float/examples/preview.svelte";
	import GooeyFilterPreview from "../../../../routes/fancy/gooey-svg-filter/examples/preview.svelte";
	import ImageTrailPreview from "../../../../routes/fancy/image-trail/examples/preview.svelte";
	import StackingCardsPreview from "../../../../routes/fancy/stacking-cards/examples/preview.svelte";
	import VariableFontProximityPreview from "../../../../routes/fancy/variable-font-cursor-proximity/examples/preview.svelte";
</script>

<section id="showcase" class="columns-1 gap-4 lg:columns-2">
	<FancyShowcaseCard
		title="Cursor attractor and gravity"
		href="/fancy/cursor-attractor-and-gravity"
		class="mb-4 break-inside-avoid"
	>
		<CursorAttractorPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Float"
		href="/fancy/float"
		class="mb-4 break-inside-avoid"
	>
		<FloatPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Variable font cursor proximity"
		href="/fancy/variable-font-cursor-proximity"
		class="mb-4 break-inside-avoid"
	>
		<VariableFontProximityPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Box carousel"
		href="/fancy/box-carousel"
		class="mb-4 break-inside-avoid"
	>
		<BoxCarouselPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Image trail"
		href="/fancy/image-trail"
		class="mb-4 break-inside-avoid"
	>
		<ImageTrailPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Drag elements"
		href="/fancy/drag-elements"
		class="mb-4 break-inside-avoid"
	>
		<DragElementsPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Circling elements"
		href="/fancy/circling-elements"
		class="mb-4 break-inside-avoid"
	>
		<CirclingElementsPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Gooey SVG filter"
		href="/fancy/gooey-svg-filter"
		class="mb-4 break-inside-avoid"
	>
		<GooeyFilterPreview />
	</FancyShowcaseCard>

	<FancyShowcaseCard
		title="Stacking cards"
		href="/fancy/stacking-cards"
		class="mb-4 break-inside-avoid"
	>
		<StackingCardsPreview />
	</FancyShowcaseCard>
</section>

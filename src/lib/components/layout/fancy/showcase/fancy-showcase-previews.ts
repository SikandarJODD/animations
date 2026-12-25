import type { Component } from "svelte";
import AnimatedGradientSvg from "../../../../../routes/fancy/animated-gradient-svg/examples/preview.svelte";
import BoxCarousel from "../../../../../routes/fancy/box-carousel/examples/preview.svelte";
import BreathingText from "../../../../../routes/fancy/breathing-text/examples/preview.svelte";
import CirclingElements from "../../../../../routes/fancy/circling-elements/examples/preview.svelte";
import CursorAttractor from "../../../../../routes/fancy/cursor-attractor-and-gravity/examples/preview.svelte";
import DragElements from "../../../../../routes/fancy/drag-elements/examples/preview.svelte";
import Float from "../../../../../routes/fancy/float/examples/preview.svelte";
import GooeySvgFilter from "../../../../../routes/fancy/gooey-svg-filter/examples/preview.svelte";
import ImageTrail from "../../../../../routes/fancy/image-trail/examples/preview.svelte";
import Letter3dSwap from "../../../../../routes/fancy/letter-3d-swap/examples/preview.svelte";
import LetterSwap from "../../../../../routes/fancy/letter-swap/examples/preview.svelte";
import MarqueeAlongSvgPath from "../../../../../routes/fancy/marquee-along-svg-path/examples/preview.svelte";
import MediaBetweenText from "../../../../../routes/fancy/media-between-text/examples/preview.svelte";
import NumberTicker from "../../../../../routes/fancy/number-ticker/examples/preview.svelte";
import ParallaxFloating from "../../../../../routes/fancy/parallax-floating/examples/preview.svelte";
import PixelTrail from "../../../../../routes/fancy/pixel-trail/examples/preview.svelte";
import PixelateSvgFilter from "../../../../../routes/fancy/pixelate-svg-filter/examples/preview.svelte";
import RandomLetterSwap from "../../../../../routes/fancy/random-letter-swap/examples/preview.svelte";
import ScrambleHover from "../../../../../routes/fancy/scramble-hover/examples/preview.svelte";
import ScrambleIn from "../../../../../routes/fancy/scramble-in/examples/preview.svelte";
import ScrollAndSwap from "../../../../../routes/fancy/scroll-and-swap/examples/preview.svelte";
import StackingCards from "../../../../../routes/fancy/stacking-cards/examples/preview.svelte";
import TextAlongPath from "../../../../../routes/fancy/text-along-path/examples/preview.svelte";
import TextHighlighter from "../../../../../routes/fancy/text-highlighter/examples/preview.svelte";
import TextRotate from "../../../../../routes/fancy/text-rotate/examples/preview.svelte";
import Typewriter from "../../../../../routes/fancy/typewriter/examples/preview.svelte";
import UnderlineAnimation from "../../../../../routes/fancy/underline-animation/examples/preview.svelte";
import UnderlineToBackground from "../../../../../routes/fancy/underline-to-background/examples/preview.svelte";
import VariableFontAndCursor from "../../../../../routes/fancy/variable-font-and-cursor/examples/preview.svelte";
import VariableFontCursorProximity from "../../../../../routes/fancy/variable-font-cursor-proximity/examples/preview.svelte";
import VariableFontHoverByLetter from "../../../../../routes/fancy/variable-font-hover-by-letter/examples/preview.svelte";
import VariableFontHoverByRandomLetter from "../../../../../routes/fancy/variable-font-hover-by-random-letter/examples/preview.svelte";
import VerticalCutReveal from "../../../../../routes/fancy/vertical-cut-reveal/examples/preview.svelte";
import { ShowcaseBadge } from "../../showcase/showcase-badge.js";

export interface FancyShowcasePreview {
	preview: Component;
	class?: string;
	previewClass?: string;
	badge?: ShowcaseBadge;
}

export const fancyShowcasePreviews: Record<string, FancyShowcasePreview> = {
	"marquee-along-svg-path": {
		preview: MarqueeAlongSvgPath,
		class: "col-span-full row-span-12 @min-[40rem]:row-span-14 @min-[62rem]:row-span-18",
		badge: ShowcaseBadge.New,
	},
	"parallax-floating": {
		preview: ParallaxFloating,
		class: "row-span-15",
		previewClass: "[&>div]:rounded-none! [&_p]:text-[clamp(2rem,9cqw,4rem)]!",
	},
	"media-between-text": {
		preview: MediaBetweenText,
		class: "row-span-9",
		previewClass:
			"px-3 [&>div]:text-[clamp(1.25rem,9cqw,3.5rem)]! [&>div>div]:h-[clamp(2rem,14cqw,6rem)]!",
	},
	"box-carousel": {
		preview: BoxCarousel,
		class: "row-span-15",
		previewClass:
			"[&>div]:min-h-0! [&>div]:p-2! [&>div>div]:space-y-8! [&>div>div>div:first-child]:pt-6!",
	},
	"text-along-path": {
		preview: TextAlongPath,
		class: "row-span-13",
		previewClass: "[&>div>div]:max-w-full [&>div>div]:px-9!",
	},
	"cursor-attractor-and-gravity": { preview: CursorAttractor, class: "row-span-14" },
	"letter-3d-swap": {
		preview: Letter3dSwap,
		class: "row-span-9",
		previewClass:
			"[&>div]:justify-center [&_p]:justify-center [&_p]:text-[clamp(1.25rem,7cqw,4rem)]!",
	},
	"animated-gradient-svg": { preview: AnimatedGradientSvg },
	float: {
		preview: Float,
		class: "row-span-13",
		previewClass: "[&>div]:p-3 [&>div]:text-center",
	},
	"image-trail": {
		preview: ImageTrail,
		class: "row-span-13",
		previewClass: "[&_[data-slot=image-trail-preview-title]]:text-[clamp(2.5rem,17cqw,7rem)]!",
	},
	"text-rotate": {
		preview: TextRotate,
		class: "row-span-9",
		previewClass: "[&>div]:p-3! [&>div]:text-[clamp(1.25rem,7cqw,3rem)]!",
	},
	"drag-elements": { preview: DragElements, class: "row-span-14" },
	"pixelate-svg-filter": {
		preview: PixelateSvgFilter,
		class: "row-span-9",
		previewClass: "px-4 text-center [&>div]:text-[clamp(1.5rem,7cqw,2.25rem)]!",
	},
	"text-highlighter": {
		preview: TextHighlighter,
		class: "row-span-14",
		previewClass: "grid-rows-[minmax(0,1fr)] [&_.mt-40]:mt-16! [&_h2]:mb-8! [&_h2]:text-3xl!",
	},
	"circling-elements": { preview: CirclingElements, class: "row-span-13" },
	"pixel-trail": {
		preview: PixelTrail,
		previewClass:
			"[&>div>div]:h-full! [&_h2]:px-3 [&_h2]:text-center [&_h2]:text-[clamp(1.5rem,7cqw,3rem)]!",
	},
	"gooey-svg-filter": {
		preview: GooeySvgFilter,
		class: "row-span-18",
		previewClass: "[&>div]:p-3! [&>div>div]:mt-20! [&>div>div]:w-full!",
	},
	"vertical-cut-reveal": {
		preview: VerticalCutReveal,
		previewClass: "[&>div]:p-5! [&>div]:text-[clamp(1.25rem,7cqw,3rem)]!",
	},
	"stacking-cards": {
		preview: StackingCards,
		class: "row-span-16",
		previewClass:
			"[&>div>div>div:not(:last-child)]:h-96! [&_.whitespace-pre]:text-[clamp(1.5rem,8cqw,3rem)]! [&_.rounded-3xl]:h-4/5! [&_.rounded-3xl]:flex-col! [&_.rounded-3xl]:gap-3 [&_.rounded-3xl]:p-4! [&_.aspect-video]:w-full!",
	},
	"variable-font-cursor-proximity": {
		preview: VariableFontCursorProximity,
		previewClass: "[&>div]:px-3 [&>div>div>span]:text-[clamp(1.5rem,7cqw,3.5rem)]!",
	},
	"scroll-and-swap": {
		preview: ScrollAndSwap,
		class: "row-span-15",
		previewClass: "[&>div>div]:pt-64! [&_.leading-none]:text-[clamp(1.25rem,6cqw,3rem)]!",
	},
	"underline-to-background": {
		preview: UnderlineToBackground,
		previewClass: "[&_h2]:p-6!",
	},
	"variable-font-and-cursor": {
		preview: VariableFontAndCursor,
		previewClass: "[&>div]:p-3! [&>div>span]:text-[clamp(2.5rem,17cqw,7rem)]!",
	},
	typewriter: {
		preview: Typewriter,
		previewClass:
			"[&>div]:items-center! [&>div]:p-6! [&>div]:text-[clamp(1.25rem,6cqw,2.25rem)]!",
	},
	"random-letter-swap": {
		preview: RandomLetterSwap,
		class: "row-span-9",
		previewClass: "[&>div]:text-[clamp(1.125rem,5cqw,2.25rem)]!",
	},
	"scramble-hover": {
		preview: ScrambleHover,
		class: "row-span-14",
		previewClass: "[&>div]:p-5! [&>div]:text-[clamp(.875rem,3.8cqw,1.125rem)]!",
	},
	"scramble-in": {
		preview: ScrambleIn,
		class: "row-span-15",
		previewClass:
			"[&>div]:p-5! [&>div]:text-left! [&>div]:text-[clamp(1rem,4cqw,1.25rem)]! [&>div]:leading-snug!",
	},
	"underline-animation": {
		preview: UnderlineAnimation,
		previewClass:
			"[&>div>div]:h-auto! [&>div>div]:gap-4! [&>div>div]:py-4! [&>div>div]:text-base!",
	},
	"number-ticker": {
		preview: NumberTicker,
		class: "row-span-9",
		previewClass: "[&>div]:p-3! [&_p]:text-[clamp(2.75rem,16cqw,7rem)]!",
	},
	"breathing-text": {
		preview: BreathingText,
		previewClass: "[&>div]:px-3 [&>div]:text-center [&>div]:text-[clamp(1.25rem,6cqw,3rem)]!",
	},
	"letter-swap": { preview: LetterSwap, class: "row-span-9" },
	"variable-font-hover-by-letter": {
		preview: VariableFontHoverByLetter,
		previewClass:
			"[&>div]:text-[clamp(.875rem,3.6cqw,1.25rem)]! [&>div>div]:p-5! [&>div>div>div]:w-full! [&_ul]:mt-4!",
	},
	"variable-font-hover-by-random-letter": {
		preview: VariableFontHoverByRandomLetter,
		class: "row-span-9",
		previewClass: "[&>div]:p-3! [&_span]:text-[clamp(1.75rem,12cqw,4rem)]!",
	},
};

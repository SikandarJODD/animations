import type { Component } from "svelte";
import { spellUIComponents, type SpellComponent } from "#lib/components/docs/registry/spell_ui.js";
import AnimatedCheckboxPreview from "../../../../../routes/spell/animated-checkbox/examples/preview.svelte";
import BarSpinnerPreview from "../../../../../routes/spell/bar-spinner/examples/preview.svelte";
import BlurRevealPreview from "../../../../../routes/spell/blur-reveal/examples/preview.svelte";
import ColorSelectorPreview from "../../../../../routes/spell/color-selector/examples/preview.svelte";
import ExplodingInputPreview from "../../../../../routes/spell/exploding-input/examples/preview.svelte";
import FallbackAvatarPreview from "../../../../../routes/spell/fallback-avatar/examples/preview.svelte";
import GradientWaveTextPreview from "../../../../../routes/spell/gradient-wave-text/examples/preview.svelte";
import HighlightedTextPreview from "../../../../../routes/spell/highlighted-text/examples/preview.svelte";
import KbdPreview from "../../../../../routes/spell/kbd/examples/preview.svelte";
import LabelInputPreview from "../../../../../routes/spell/label-input/examples/preview.svelte";
import LogoCarouselPreview from "../../../../../routes/spell/logo-carousel/examples/preview.svelte";
import MarqueePreview from "../../../../../routes/spell/marquee/examples/preview.svelte";
import PerspectiveBookPreview from "../../../../../routes/spell/perspective-book/examples/preview.svelte";
import QRCodePreview from "../../../../../routes/spell/qrcode/examples/preview.svelte";
import RandomizedTextPreview from "../../../../../routes/spell/randomized-text/examples/preview.svelte";
import SignaturePreview from "../../../../../routes/spell/signature/examples/preview.svelte";
import SlideUpTextPreview from "../../../../../routes/spell/slide-up-text/examples/preview.svelte";
import SpecialTextPreview from "../../../../../routes/spell/special-text/examples/preview.svelte";
import SpotifyCardPreview from "../../../../../routes/spell/spotify-card/examples/preview.svelte";
import TextMarqueePreview from "../../../../../routes/spell/text-marquee/examples/preview.svelte";
import TiltCardPreview from "../../../../../routes/spell/tilt-card/examples/preview.svelte";
import WordsStaggerPreview from "../../../../../routes/spell/words-stagger/examples/preview.svelte";
import SpellBadgePreview from "./spell-badge-preview.svelte";

type SpellShowcasePreview = {
	preview: Component;
	class?: string;
	previewClass?: string;
};

export type SpellShowcaseItem = SpellComponent & SpellShowcasePreview;

const wrapPreview = "[&>div]:flex-wrap [&>div]:justify-center [&>div]:gap-2";
const compactCard = "min-h-64";
const mediumCard = "min-h-72";
const tallCard = "min-h-84";
const largeTextCard = "min-h-104 @min-[44rem]:min-h-120";
const textPreviewPadding = "px-[clamp(1rem,6cqw,3rem)] py-7";

const previewById = {
	signature: { preview: SignaturePreview, class: tallCard },
	"gradient-wave-text": {
		preview: GradientWaveTextPreview,
		class: tallCard,
		previewClass: "text-center",
	},
	qrcode: { preview: QRCodePreview, class: mediumCard },
	"special-text": { preview: SpecialTextPreview, class: tallCard },
	"words-stagger": {
		preview: WordsStaggerPreview,
		previewClass: "text-center",
	},
	"highlighted-text": {
		preview: HighlightedTextPreview,
		class: tallCard,
		previewClass: "text-center [&>div]:block",
	},
	"perspective-book": {
		preview: PerspectiveBookPreview,
		class: "min-h-128",
		previewClass: "[&>div]:py-4 [&_.transform-3d]:max-w-[calc(100cqw-2rem)]",
	},
	"tilt-card": {
		preview: TiltCardPreview,
		class: "min-h-104",
		previewClass: "[&>div]:w-full [&_.aspect-video]:max-w-full max-sm:[&_.aspect-video]:p-4",
	},
	"spotify-card": { preview: SpotifyCardPreview, class: mediumCard },
	badge: { preview: SpellBadgePreview, class: mediumCard },
	marquee: { preview: MarqueePreview, class: tallCard, previewClass: "px-0" },
	"logo-carousel": {
		preview: LogoCarouselPreview,
		class: tallCard,
		previewClass:
			"[&>div>div]:gap-4 @min-[32rem]/preview:[&>div>div]:gap-10 [&_img]:size-[min(6rem,16cqw)]",
	},
	"fallback-avatar": {
		preview: FallbackAvatarPreview,
		class: compactCard,
		previewClass: wrapPreview,
	},
	kbd: { preview: KbdPreview, class: compactCard, previewClass: wrapPreview },
	"bar-spinner": { preview: BarSpinnerPreview, class: compactCard },
	"blur-reveal": {
		preview: BlurRevealPreview,
		class: largeTextCard,
		previewClass: `${textPreviewPadding} text-center`,
	},
	"slide-up-text": {
		preview: SlideUpTextPreview,
		class: tallCard,
		previewClass: "text-center",
	},
	"text-marquee": {
		preview: TextMarqueePreview,
		class: largeTextCard,
		previewClass: `${textPreviewPadding} [&_span]:text-[clamp(1rem,6cqw,1.875rem)]`,
	},
	"randomized-text": {
		preview: RandomizedTextPreview,
		class: largeTextCard,
		previewClass: textPreviewPadding,
	},
	"color-selector": { preview: ColorSelectorPreview, class: compactCard },
	"label-input": { preview: LabelInputPreview },
	"animated-checkbox": { preview: AnimatedCheckboxPreview, class: compactCard },
	"exploding-input": {
		preview: ExplodingInputPreview,
		previewClass: "[&>div]:w-full",
	},
} satisfies Record<string, SpellShowcasePreview>;

export const spellShowcaseTabs = ["All", "Components", "Text Animations", "Inputs"] as const;

type SpellShowcaseTab = (typeof spellShowcaseTabs)[number];
type PreviewId = keyof typeof previewById;
type ShowcaseRow = readonly (readonly PreviewId[])[];

const featuredTextRow = [["words-stagger"], ["slide-up-text", "gradient-wave-text"]] as const;
const logoRow = [["logo-carousel"], ["marquee"]] as const;
const cardRow = [["perspective-book"], ["tilt-card"], ["spotify-card", "badge"]] as const;
const inputRows = [
	[["label-input"], ["exploding-input"]],
	[["color-selector"], ["animated-checkbox"]],
] as const;

const layouts = {
	All: [
		featuredTextRow,
		[
			["qrcode", "signature"],
			["special-text", "highlighted-text"],
		],
		logoRow,
		cardRow,
		[["fallback-avatar"], ["kbd"], ["bar-spinner"]],
		[["blur-reveal"], ["randomized-text"]],
		[["text-marquee"]],
		...inputRows,
	],
	Components: [[["qrcode"], ["fallback-avatar"]], logoRow, cardRow, [["kbd"], ["bar-spinner"]]],
	"Text Animations": [
		featuredTextRow,
		[["special-text"], ["signature"]],
		[["highlighted-text"], ["blur-reveal"]],
		[["randomized-text"], ["text-marquee"]],
	],
	Inputs: inputRows,
} satisfies Record<SpellShowcaseTab, readonly ShowcaseRow[]>;

const componentsById = new Map(spellUIComponents.map((item) => [item.id, item]));

export function getSpellShowcaseRows(tab: SpellShowcaseTab): SpellShowcaseItem[][][] {
	return layouts[tab]
		.map((row) =>
			row
				.map((column) =>
					column.flatMap((id) => {
						const item = componentsById.get(id);
						return item ? [{ ...item, ...previewById[id] }] : [];
					})
				)
				.filter((column) => column.length > 0)
		)
		.filter((row) => row.length > 0);
}

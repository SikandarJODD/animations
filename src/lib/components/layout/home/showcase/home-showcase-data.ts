import { fancyUIComponents } from "#lib/components/docs/registry/fancy_ui.js";
import { magicUIComponents } from "#lib/components/docs/registry/magic-ui.js";
import { spellUIComponents } from "#lib/components/docs/registry/spell_ui.js";
import type { Component } from "svelte";
import { ShowcaseBadge } from "../../showcase/showcase-badge.js";

export const homeShowcaseTabs = [
	"All",
	"Components",
	"Text Animations",
	"Special Effects",
	"Motion & Interaction",
] as const;

type ShowcaseCategory = Exclude<(typeof homeShowcaseTabs)[number], "All">;

const collections = {
	"Magic UI": magicUIComponents,
	"Fancy Components": fancyUIComponents,
	"Spell UI": spellUIComponents,
};

type Collection = keyof typeof collections;

type PreviewOptions = {
	height: number;
	previewClass?: string;
	badge?: ShowcaseBadge;
};

export type HomeShowcaseItem = PreviewOptions & {
	id: string;
	name: string;
	href: string;
	collection: Collection;
	category: ShowcaseCategory;
	loadPreview: () => Promise<{ default: Component }>;
};

function showcaseItem(
	collection: Collection,
	id: string,
	category: ShowcaseCategory,
	loadPreview: HomeShowcaseItem["loadPreview"],
	options: PreviewOptions
): HomeShowcaseItem {
	const component = collections[collection].find((entry) => entry.id === id);
	if (!component) {
		throw new Error(`Missing showcase component "${id}" in ${collection}`);
	}

	return {
		...options,
		id,
		name: component.name,
		href: component.href,
		collection,
		category,
		loadPreview,
	};
}

// Heights in rem reserve space for previews in the single-column layout.
export const homeShowcaseItems = [
	showcaseItem(
		"Magic UI",
		"dither",
		"Special Effects",
		() => import("../../magic/examples/dither-text-mask-preview.svelte"),
		{ height: 22, previewClass: "p-0", badge: ShowcaseBadge.New }
	),
	showcaseItem(
		"Magic UI",
		"orbiting-circles",
		"Motion & Interaction",
		() => import("../../magic/examples/orbiting-circles-preview.svelte"),
		{ height: 23 }
	),
	showcaseItem(
		"Fancy Components",
		"marquee-along-svg-path",
		"Motion & Interaction",
		() => import("../../../../../routes/fancy/marquee-along-svg-path/examples/preview.svelte"),
		{ height: 26, previewClass: "p-0", badge: ShowcaseBadge.New }
	),
	showcaseItem(
		"Spell UI",
		"slide-up-text",
		"Text Animations",
		() => import("../../../../../routes/spell/slide-up-text/examples/preview.svelte"),
		{ height: 23, previewClass: "[&>span]:text-[clamp(1.75rem,8cqw,4.5rem)]!" }
	),
	showcaseItem(
		"Magic UI",
		"dia-text-reveal",
		"Text Animations",
		() => import("../../magic/examples/dia-text-reveal-preview.svelte"),
		{ height: 23, previewClass: "[&>div]:min-h-0! [&_h2]:text-[clamp(1.75rem,6.5cqw,4rem)]!" }
	),
	showcaseItem(
		"Spell UI",
		"gradient-wave-text",
		"Text Animations",
		() => import("../../../../../routes/spell/gradient-wave-text/examples/preview.svelte"),
		{ height: 24, previewClass: "[&>div]:text-[clamp(1.75rem,9cqw,5rem)]!" }
	),
	showcaseItem(
		"Spell UI",
		"special-text",
		"Text Animations",
		() => import("../../../../../routes/spell/special-text/examples/preview.svelte"),
		{ height: 20, previewClass: "[&>span]:text-[clamp(1.25rem,5cqw,2.5rem)]!" }
	),
	showcaseItem(
		"Spell UI",
		"signature",
		"Text Animations",
		() => import("../../../../../routes/spell/signature/examples/preview.svelte"),
		{ height: 18 }
	),
	showcaseItem(
		"Fancy Components",
		"circling-elements",
		"Motion & Interaction",
		() => import("../../../../../routes/fancy/circling-elements/examples/preview.svelte"),
		{
			height: 31,
			previewClass:
				"p-0 [&>div]:h-full! @max-[24rem]/preview:[&_.animate-circling]:[--radius:86]! @min-[32rem]/preview:[&_.animate-circling]:[--radius:139]!",
		}
	),
	showcaseItem(
		"Fancy Components",
		"breathing-text",
		"Text Animations",
		() => import("../../../../../routes/fancy/breathing-text/examples/preview.svelte"),
		{ height: 24, previewClass: "[&>div]:text-[clamp(1.25rem,6cqw,3rem)]!" }
	),
	showcaseItem(
		"Magic UI",
		"animated-shiny-text",
		"Text Animations",
		() =>
			import("../../../../../routes/magic/docs/components/animated-shiny-text/examples/preview.svelte"),
		{ height: 19, previewClass: "[&>div]:min-h-0! @max-[19rem]/preview:[&_span]:text-sm" }
	),
	showcaseItem(
		"Spell UI",
		"perspective-book",
		"Components",
		() => import("../../../../../routes/spell/perspective-book/examples/preview.svelte"),
		{ height: 37, previewClass: "[&_.transform-3d]:max-w-[calc(100cqw-2rem)] [&>div]:py-2" }
	),
	showcaseItem(
		"Fancy Components",
		"gooey-svg-filter",
		"Special Effects",
		() => import("../../../../../routes/fancy/gooey-svg-filter/examples/preview.svelte"),
		{
			height: 36,
			previewClass: "p-0 [&>div]:h-full! [&>div]:p-3! [&>div>div]:mt-16! [&>div>div]:w-full!",
		}
	),
	showcaseItem(
		"Magic UI",
		"dock",
		"Components",
		() =>
			import("../../../../../routes/magic/docs/components/dock/examples/colored-icons.svelte"),
		{
			height: 20,
			previewClass: "px-2 [&>div>div]:mt-0 @max-[24rem]/preview:[&>div>div]:scale-75",
		}
	),
	showcaseItem(
		"Magic UI",
		"glyph-matrix",
		"Special Effects",
		() =>
			import("../../../../../routes/magic/docs/components/glyph-matrix/examples/preview.svelte"),
		{ height: 24, previewClass: "p-0 [&>div]:h-full!" }
	),
	showcaseItem(
		"Fancy Components",
		"text-along-path",
		"Text Animations",
		() => import("../../../../../routes/fancy/text-along-path/examples/preview.svelte"),
		{
			height: 32,
			previewClass: "p-0 [&>div]:h-full! [&>div>div]:max-w-[calc(100cqw-1rem)]",
		}
	),
	showcaseItem(
		"Spell UI",
		"tilt-card",
		"Components",
		() => import("../../../../../routes/spell/tilt-card/examples/preview.svelte"),
		{
			height: 24,
			previewClass: "[&>div]:w-full [&_.aspect-video]:max-w-full [&_.aspect-video]:p-4",
		}
	),
	showcaseItem(
		"Spell UI",
		"logo-carousel",
		"Components",
		() => import("../../../../../routes/spell/logo-carousel/examples/preview.svelte"),
		{
			height: 23,
			previewClass:
				"[&>div>div]:gap-[clamp(0.5rem,3cqw,2.5rem)]! [&_img]:size-[min(6rem,16cqw)]!",
		}
	),
	showcaseItem(
		"Spell UI",
		"marquee",
		"Components",
		() => import("../../../../../routes/spell/marquee/examples/preview.svelte"),
		{
			height: 23,
			previewClass:
				"p-0 [&>div]:mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [&_img]:mx-[clamp(1rem,4cqw,2rem)] [&_img]:size-[min(6rem,18cqw)]",
		}
	),
	showcaseItem(
		"Magic UI",
		"animated-beam",
		"Motion & Interaction",
		() =>
			import("../../../../../routes/magic/docs/components/animated-beam/examples/animated-beam-publish.svelte"),
		{
			height: 29,
			previewClass: "px-2 [&>div]:max-w-2xl! [&>div]:px-2! [&_.grid]:gap-x-2",
		}
	),
	showcaseItem(
		"Magic UI",
		"flow",
		"Special Effects",
		() => import("../../../../../routes/magic/docs/components/flow/examples/simple.svelte"),
		{
			height: 24,
			previewClass:
				"px-2 [&_[data-slot=frame-panel]>div>div]:px-2! [&_[data-testid=flow-contents]_ul]:gap-[clamp(1.25rem,8cqw,3.5rem)]",
		}
	),
	showcaseItem(
		"Fancy Components",
		"image-trail",
		"Motion & Interaction",
		() => import("../../../../../routes/fancy/image-trail/examples/preview.svelte"),
		{
			height: 35,
			previewClass:
				"p-0 [&>div]:h-full! [&_[data-slot=image-trail-preview-title]]:text-[clamp(2.5rem,17cqw,7rem)]!",
		}
	),
	showcaseItem(
		"Fancy Components",
		"media-between-text",
		"Text Animations",
		() => import("../../../../../routes/fancy/media-between-text/examples/preview.svelte"),
		{
			height: 23,
			previewClass:
				"[&>div]:text-[clamp(1.25rem,8cqw,3.5rem)]! [&>div>div]:h-[clamp(2rem,14cqw,6rem)]!",
		}
	),
	showcaseItem(
		"Magic UI",
		"dither-shader",
		"Special Effects",
		() => import("../../magic/examples/dither-shader-preview.svelte"),
		{
			height: 28,
			previewClass:
				"p-0 [&>figure]:flex [&>figure]:h-full [&>figure]:max-w-none [&>figure]:flex-col [&>figure>div]:min-h-0 [&>figure>div]:flex-1 [&>figure>div]:rounded-none [&_figcaption]:hidden",
		}
	),
	showcaseItem(
		"Spell UI",
		"words-stagger",
		"Text Animations",
		() => import("../../../../../routes/spell/words-stagger/examples/preview.svelte"),
		{ height: 28, previewClass: "[&>div]:text-[clamp(1.5rem,6cqw,3.5rem)]!" }
	),
	showcaseItem(
		"Fancy Components",
		"pixel-trail",
		"Special Effects",
		() => import("../../../../../routes/fancy/pixel-trail/examples/preview.svelte"),
		{
			height: 27,
			previewClass:
				"p-0 [&>div>div]:h-full! [&_h2]:px-3 [&_h2]:text-[clamp(1.5rem,7cqw,3rem)]!",
		}
	),
	showcaseItem(
		"Spell UI",
		"exploding-input",
		"Components",
		() => import("../../../../../routes/spell/exploding-input/examples/preview.svelte"),
		{ height: 20, previewClass: "[&>div]:w-full" }
	),
	showcaseItem(
		"Magic UI",
		"magic-card",
		"Components",
		() => import("../../magic/examples/magic-card-preview.svelte"),
		{ height: 25 }
	),
	showcaseItem(
		"Fancy Components",
		"drag-elements",
		"Motion & Interaction",
		() => import("../../../../../routes/fancy/drag-elements/examples/preview.svelte"),
		{ height: 38, previewClass: "p-0 [&>div]:h-full! [&_img]:max-w-24" }
	),
	showcaseItem(
		"Spell UI",
		"animated-checkbox",
		"Components",
		() => import("../../../../../routes/spell/animated-checkbox/examples/preview.svelte"),
		{ height: 18 }
	),
	showcaseItem(
		"Fancy Components",
		"animated-gradient-svg",
		"Special Effects",
		() => import("../../../../../routes/fancy/animated-gradient-svg/examples/preview.svelte"),
		{ height: 26, previewClass: "[&>div>div]:max-w-2xl!" }
	),
];

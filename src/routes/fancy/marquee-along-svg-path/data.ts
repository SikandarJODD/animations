import IndexTsRaw from "#lib/components/fancy/marquee-along-svg-path/index.ts?raw";
import MarqueeAlongSvgPathSvelteRaw from "#lib/components/fancy/marquee-along-svg-path/marquee-along-svg-path.svelte?raw";
import PathMarqueeItemSvelteRaw from "#lib/components/fancy/marquee-along-svg-path/path-marquee-item.svelte?raw";
import PathMarqueeLayoutTsRaw from "#lib/components/fancy/marquee-along-svg-path/path-marquee-layout.ts?raw";
import PathMarqueeMotionSvelteTsRaw from "#lib/components/fancy/marquee-along-svg-path/path-marquee-motion.svelte.ts?raw";
import { seo_config } from "#lib/config/seo.js";
import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import { FANCY_TITLE_TEMPLATE } from "../seo.js";
import ChangeSpeed from "./examples/change-speed.svelte";
import ChangeSpeedRaw from "./examples/change-speed.svelte?raw";
import MorphThePath from "./examples/morph-the-path.svelte";
import MorphThePathRaw from "./examples/morph-the-path.svelte?raw";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import ScaleImages from "./examples/scale-images.svelte";
import ScaleImagesRaw from "./examples/scale-images.svelte?raw";
import ShowPath from "./examples/show-path.svelte";
import ShowPathRaw from "./examples/show-path.svelte?raw";
import { guide, originalDocsUrl } from "./guide";

export const meta: ComponentMeta = {
	id: "marquee-along-svg-path",
	title: "Marquee Along SVG Path",
	description: "A component that scrolls html elements along an SVG path.",
	category: "fancy",
	badge: "new",
};

const seo: SEO = {
	title: "SVG Path Marquee for Svelte 5",
	description:
		"Animate text and images along a custom SVG path in Svelte 5, with adjustable speed and drag controls.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: [
		{
			url: `${seo_config.url}/og/marquee-along-svg-path.png`,
			width: 1200,
			height: 630,
			alt: "Colorful outlined shapes following a curved SVG marquee path",
		},
	],
	keywords: ["Svelte 5", "SVG marquee", "SVG path animation", "Fancy Components"],
};

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed", "svg-path-commander"],
	installCode: [
		{
			filename: "marquee-along-svg-path.svelte",
			filecode: MarqueeAlongSvgPathSvelteRaw,
			lang: "svelte",
			isExpand: true,
		},
		{
			filename: "path-marquee-item.svelte",
			filecode: PathMarqueeItemSvelteRaw,
			lang: "svelte",
		},
		{
			filename: "path-marquee-layout.ts",
			filecode: PathMarqueeLayoutTsRaw,
			lang: "typescript",
		},
		{
			filename: "path-marquee-motion.svelte.ts",
			filecode: PathMarqueeMotionSvelteTsRaw,
			lang: "typescript",
		},
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
	],
	folderStructure: `src/
└── lib/
    └── components/
        └── fancy/
            └── marquee-along-svg-path/
                ├── marquee-along-svg-path.svelte
                ├── path-marquee-item.svelte
                ├── path-marquee-layout.ts
                ├── path-marquee-motion.svelte.ts
                └── index.ts`,
};

export const data: ComponentDoc = {
	...meta,
	seo,
	preview: Preview,
	previewClass: "h-80 min-h-0 p-0 sm:h-112",
	previewCode: {
		filename: "preview.svelte",
		filecode: PreviewCodeRaw,
		lang: "svelte",
		hideLines: true,
		highlight: [[30, 31]],
	},
	installBlock,
	originalDocsUrl,
	guide,
	examples: [
		{
			name: "Show the path",
			description: "Turn on Show path to see the line the shapes follow.",
			preview: ShowPath,
			previewClass: "p-0",
			showRetry: false,
			code: {
				filename: "show-path.svelte",
				filecode: ShowPathRaw,
				lang: "svelte",
				hideLines: true,
				highlight: [39, 60],
			},
		},
		{
			name: "Change the speed",
			description: "Move the slider to change the speed. Zero pauses the shapes.",
			preview: ChangeSpeed,
			previewClass: "p-0",
			showRetry: false,
			code: {
				filename: "change-speed.svelte",
				filecode: ChangeSpeedRaw,
				lang: "svelte",
				hideLines: true,
				highlight: [39, 64],
			},
		},
		{
			name: "Scale the shapes",
			description: "Turn on Scale shapes to shrink the pieces while the path stays in place.",
			preview: ScaleImages,
			previewClass: "p-0",
			showRetry: false,
			code: {
				filename: "scale-images.svelte",
				filecode: ScaleImagesRaw,
				lang: "svelte",
				hideLines: true,
				highlight: [40, 61],
			},
		},
		{
			name: "Morph the path",
			description: "Pick a path and watch the shapes follow it as the curve changes.",
			preview: MorphThePath,
			previewClass: "p-0",
			showRetry: false,
			code: {
				filename: "morph-the-path.svelte",
				filecode: MorphThePathRaw,
				lang: "svelte",
				hideLines: true,
				highlight: [74, 79, 94],
			},
		},
	],
	props: [
		{
			props: [
				{
					name: "items",
					type: "readonly T[]",
					required: true,
					description: "Items spaced evenly along the path.",
				},
				{
					name: "children",
					type: "Snippet<[T, number]>",
					required: true,
					description: "Renders each item with its original index.",
				},
				{
					name: "path",
					type: "string",
					required: true,
					description: "SVG path data, in the same format as a path's d attribute.",
				},
				{
					name: "getItemKey",
					type: "(item: T, index: number) => string | number",
					default: "Item index",
					description: "Provides a stable key for each item.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Classes for the outer wrapper.",
				},
				{
					name: "pathId",
					type: "string",
					default: "Auto-generated",
					description: "ID of the SVG path element.",
				},
				{
					name: "viewBox",
					type: "string",
					default: '"0 0 100 100"',
					description: "Coordinate space used by the path.",
				},
				{
					name: "preserveAspectRatio",
					type: "PreserveAspectRatio",
					default: '"xMidYMid meet"',
					description: "Controls how the SVG viewBox fits and aligns in its viewport.",
				},
				{
					name: "width",
					type: "string | number",
					default: '"100%"',
					description: "Width of the SVG viewport.",
				},
				{
					name: "height",
					type: "string | number",
					default: '"100%"',
					description: "Height of the SVG viewport.",
				},
				{
					name: "showPath",
					type: "boolean",
					default: "false",
					description: "Draws the path with the current text color.",
				},
				{
					name: "responsive",
					type: "boolean",
					default: "false",
					description:
						"Scales items with the SVG. By default, items keep their original size.",
				},
				{
					name: "repeat",
					type: "number",
					default: "3",
					description: "Number of copies of the item list, including the original.",
				},
				{
					name: "baseVelocity",
					type: "number",
					default: "5",
					description: "Percentage points of the path traveled per second.",
				},
				{
					name: "direction",
					type: '"normal" | "reverse"',
					default: '"normal"',
					description: "Starting direction of the marquee.",
				},
				{
					name: "easing",
					type: "(progress: number) => number",
					description: "Remaps each item's normalized progress along the path.",
				},
				{
					name: "slowdownOnHover",
					type: "boolean",
					default: "false",
					description: "Slows the marquee when the pointer hovers over an item.",
				},
				{
					name: "slowDownFactor",
					type: "number",
					default: "0.3",
					description: "Speed multiplier while an item is hovered.",
				},
				{
					name: "slowDownSpringConfig",
					type: "SpringOptions",
					default: "{ damping: 50, stiffness: 400 }",
					description: "Spring settings for changes in hover speed.",
				},
				{
					name: "useScrollVelocity",
					type: "boolean",
					default: "false",
					description: "Speeds up the marquee as the scroll velocity increases.",
				},
				{
					name: "scrollAwareDirection",
					type: "boolean",
					default: "false",
					description: "Changes the marquee direction to match the scroll direction.",
				},
				{
					name: "scrollSpringConfig",
					type: "SpringOptions",
					default: "{ damping: 50, stiffness: 400 }",
					description: "Spring settings for smoothing scroll velocity.",
				},
				{
					name: "scrollContainer",
					type: "HTMLElement | null",
					default: "Page",
					description: "Element to observe when a scroll option is enabled.",
				},
				{
					name: "draggable",
					type: "boolean",
					default: "false",
					description: "Lets users move the marquee by dragging horizontally.",
				},
				{
					name: "dragSensitivity",
					type: "number",
					default: "0.2",
					description: "Path progress in percentage points per pixel dragged.",
				},
				{
					name: "dragVelocityDecay",
					type: "number",
					default: "0.96",
					description: "Fraction of drag velocity kept per 60 Hz frame after release.",
				},
				{
					name: "dragAwareDirection",
					type: "boolean",
					default: "false",
					description: "Continues in the last drag direction after release.",
				},
				{
					name: "grabCursor",
					type: "boolean",
					default: "false",
					description: "Shows grab and grabbing cursors when dragging is enabled.",
				},
				{
					name: "enableRollingZIndex",
					type: "boolean",
					default: "true",
					description: "Updates each item's stacking order as it moves along the path.",
				},
				{
					name: "zIndexBase",
					type: "number",
					default: "1",
					description: "Starting z-index for items at the beginning of the path.",
				},
				{
					name: "zIndexRange",
					type: "number",
					default: "10",
					description: "Amount added to the base z-index over one path traversal.",
				},
				{
					name: "cssVariableInterpolation",
					type: "readonly PathCssVariable[]",
					default: "[]",
					description:
						"Each entry interpolates a CSS custom property from its start to end value.",
				},
			],
		},
	],
};

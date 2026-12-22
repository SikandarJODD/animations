import ImageTrailItemSvelteRaw from "#lib/components/fancy/image-trail/image-trail-item.svelte?raw";
import ImageTrailSvelteRaw from "#lib/components/fancy/image-trail/image-trail.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/image-trail/index.ts?raw";

import type { Example } from "#lib/types/examples.js";
import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import NonImageElements from "./examples/non-image-elements.svelte";
import NonImageElementsRaw from "./examples/non-image-elements.svelte?raw";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "image-trail",
	title: "Image Trail",
	description:
		"A component that creates a trail effect on cursor/touch movement. Works also with videos, SVGs, or any type of HTML elements.",
	category: "fancy",
};

const seo: SEO = {
	title: "Image Trail",
	description:
		"Create configurable cursor trails from images, videos, SVGs, or arbitrary HTML elements in Svelte.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: ["Image Trail", "Svelte", "Cursor Trail", "Motion SV", "Fancy Components"],
};

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed"],
	installCode: [
		{
			filename: "image-trail-item.svelte",
			filecode: ImageTrailItemSvelteRaw,
			lang: "svelte",
			isExpand: true,
		},
		{ filename: "image-trail.svelte", filecode: ImageTrailSvelteRaw, lang: "svelte" },
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
	],
	folderStructure:
		"src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- image-trail/\n                |-- image-trail-item.svelte\n                |-- image-trail.svelte\n                `-- index.ts",
};

const examples: Example[] = [
	{
		name: "Non-image Elements",
		description: "Trail items can contain SVG, video, images, or ordinary HTML.",
		preview: NonImageElements,
		previewClass: "p-0",
		code: {
			filename: "non-image-elements.svelte",
			filecode: NonImageElementsRaw,
			lang: "svelte",
		},
	},
];

export const data: ComponentDoc = {
	...meta,
	preview: Preview,
	previewClass: "p-0",
	previewCode: {
		filename: "preview.svelte",
		filecode: PreviewCodeRaw,
		lang: "svelte",
		hideLines: true,
	},
	installBlock,
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { ImageTrail, ImageTrailItem } from "#lib/components/fancy/image-trail/index.js";
</script>

<ImageTrail threshold={80} class="h-96">
	<ImageTrailItem>
		<img src="/image.jpg" alt="" class="h-24 w-24 object-cover" />
	</ImageTrailItem>
</ImageTrail>`,
			lang: "svelte",
		},
	},
	examples,
	seo,
	props: [
		{
			name: "ImageTrail",
			props: [
				{
					name: "children",
					type: "Snippet",
					required: true,
					description: "One or more ImageTrailItem components to cycle through.",
				},
				{
					name: "as",
					type: "keyof SvelteHTMLElements",
					default: '"div"',
					description: "HTML element used for the trail container.",
				},
				{
					name: "threshold",
					type: "number",
					default: "100",
					description: "Pointer travel distance required before showing the next item.",
				},
				{
					name: "intensity",
					type: "number",
					default: "0.3",
					description: "Interpolation strength used to smooth item positions.",
				},
				{
					name: "keyframes",
					type: "DOMKeyframesDefinition",
					description:
						"Opacity, scale, rotation, or other keyframes applied to each trail item.",
				},
				{
					name: "keyframesOptions",
					type: "AnimationOptions",
					description: "Timing options applied to the item animation.",
				},
				{
					name: "trailElementAnimationKeyframes",
					type: "{ x?: AnimationOptions; y?: AnimationOptions }",
					description:
						"Independent motion settings for the item's horizontal and vertical travel.",
				},
				{
					name: "repeatChildren",
					type: "number",
					default: "3",
					description: "Number of times the supplied item sequence is repeated.",
				},
				{
					name: "baseZIndex",
					type: "number",
					default: "0",
					description: "Base z-index added to every generated trail item.",
				},
				{
					name: "zIndexDirection",
					type: '"new-on-top" | "old-on-top"',
					default: '"new-on-top"',
					description:
						"Controls whether newer or older trail items appear above the others.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Classes merged onto the trail container.",
				},
			],
		},
		{
			name: "ImageTrailItem",
			props: [
				{
					name: "children",
					type: "Snippet",
					required: true,
					description: "Image, video, SVG, or HTML content rendered as a trail item.",
				},
				{
					name: "as",
					type: "keyof SvelteHTMLElements",
					default: '"div"',
					description: "HTML element used for the trail item wrapper.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Classes merged onto the trail item wrapper.",
				},
			],
		},
	],
};

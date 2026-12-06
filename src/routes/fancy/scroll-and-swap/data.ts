import IndexTsRaw from "#lib/components/fancy/scroll-and-swap/index.ts?raw";
import ScrollAndSwapSvelteRaw from "#lib/components/fancy/scroll-and-swap/scroll-and-swap.svelte?raw";

import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "scroll-and-swap",
	title: "Scroll And Swap",
	description: "A text component that swaps the letters vertically on scroll.",
	category: "fancy",
};

const seo: SEO = {
	title: "Scroll And Swap",
	description:
		"Swap text vertically as it moves through a page or custom scroll container with Svelte and Motion SV.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: [
		"Scroll And Swap",
		"Svelte",
		"Scroll Text Animation",
		"Motion SV",
		"Fancy Components",
	],
};

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv"],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true },
		{ filename: "scroll-and-swap.svelte", filecode: ScrollAndSwapSvelteRaw, lang: "svelte" },
	],
	folderStructure:
		"src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- scroll-and-swap/\n                |-- index.ts\n                `-- scroll-and-swap.svelte",
};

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
	import { ScrollAndSwap } from "#lib/components/fancy/scroll-and-swap/index.js";
</script>

<ScrollAndSwap text="Scroll to swap" />`,
			lang: "svelte",
		},
	},
	examples: [],
	seo,
	props: [
		{
			props: [
				{
					name: "text",
					type: "string",
					description: "Text displayed by both animated layers.",
				},
				{
					name: "children",
					type: "Snippet",
					description: "Alternative slotted text content when `text` is omitted.",
				},
				{
					name: "as",
					type: "keyof SvelteHTMLElements",
					default: '"span"',
					description: "HTML element used for the wrapper.",
				},
				{
					name: "scrollContainer",
					type: "HTMLElement | null",
					default: "null",
					description: "Optional element whose scroll progress drives the swap.",
				},
				{
					name: "offset",
					type: "UseScrollOptions['offset']",
					default: '["0 0", "0 1"]',
					description: "Start and end offsets for the scroll progress.",
				},
				{
					name: "springConfig",
					type: "SpringOptions",
					description: "Spring settings applied to the scroll progress.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Classes merged onto the wrapper.",
				},
			],
		},
	],
};

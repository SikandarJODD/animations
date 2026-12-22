import CenterUnderlineRaw from "#lib/components/fancy/underline-animation/center-underline.svelte?raw";
import ComesInGoesOutUnderlineRaw from "#lib/components/fancy/underline-animation/comes-in-goes-out-underline.svelte?raw";
import GoesOutComesInUnderlineRaw from "#lib/components/fancy/underline-animation/goes-out-comes-in-underline.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/underline-animation/index.ts?raw";
import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import Preview from "./examples/preview.svelte";
import PreviewRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "underline-animation",
	title: "Underline Animation",
	description: "Add animated underlines to text with three hover-driven motion styles.",
	category: "fancy",
	badge: "new",
};

const seo: SEO = {
	title: "Underline Animation Component for Svelte",
	description:
		"Add responsive hover underline animations to text with Center, Comes In Goes Out, and Goes Out Comes In variants.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: ["Underline Animation", "Svelte Fancy Components", "Svelte 5", "Motion SV"],
};

export const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed"],
	installCode: [
		{
			filename: "center-underline.svelte",
			filecode: CenterUnderlineRaw,
			lang: "svelte",
			isExpand: true,
		},
		{
			filename: "comes-in-goes-out-underline.svelte",
			filecode: ComesInGoesOutUnderlineRaw,
			lang: "svelte",
		},
		{
			filename: "goes-out-comes-in-underline.svelte",
			filecode: GoesOutComesInUnderlineRaw,
			lang: "svelte",
		},
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
	],
	folderStructure: `src/
└── lib/
    └── components/
        └── fancy/
            └── underline-animation/
                ├── center-underline.svelte
                ├── comes-in-goes-out-underline.svelte
                ├── goes-out-comes-in-underline.svelte
                └── index.ts`,
};

export const data: ComponentDoc = {
	...meta,
	seo,
	installBlock,
	preview: Preview,
	previewClass: "p-0",
	previewCode: { filename: "preview.svelte", filecode: PreviewRaw, lang: "svelte" },
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { CenterUnderline, ComesInGoesOutUnderline, GoesOutComesInUnderline } from "#lib/components/fancy/underline-animation/index.js";
</script>

<CenterUnderline as="a" href="/about">Center underline</CenterUnderline>
<ComesInGoesOutUnderline direction="left">Comes in, goes out</ComesInGoesOutUnderline>
<GoesOutComesInUnderline direction="right">Goes out, comes in</GoesOutComesInUnderline>`,
			lang: "svelte",
		},
	},
	props: [
		{
			name: "Shared props",
			props: [
				{
					name: "children",
					type: "Snippet",
					required: true,
					description: "Text or content displayed inside the underline wrapper.",
				},
				{
					name: "as",
					type: "keyof SvelteHTMLElements",
					default: '"span"',
					description: "Element rendered by the component.",
				},
				{
					name: "class",
					type: "ClassValue",
					default: "undefined",
					description: "Classes merged onto the wrapper.",
				},
				{
					name: "underlineHeightRatio",
					type: "number",
					default: "0.1",
					description: "Underline thickness relative to the font size.",
				},
				{
					name: "underlinePaddingRatio",
					type: "number",
					default: "0.01",
					description: "Distance from the text relative to the font size.",
				},
				{
					name: "transition",
					type: "Transition",
					description: "Motion transition used by the underline.",
				},
			],
		},
		{
			name: "Directional variants",
			props: [
				{
					name: "direction",
					type: '"left" | "right"',
					default: '"left"',
					description:
						"Starting side for ComesInGoesOutUnderline and GoesOutComesInUnderline.",
				},
			],
		},
	],
};

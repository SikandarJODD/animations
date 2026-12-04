import BreathingTextSvelteRaw from "#lib/components/fancy/breathing-text/breathing-text.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/breathing-text/index.ts?raw";

import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "breathing-text",
	title: "Breathing Text",
	description:
		"A text component that animates the font variation settings of letters in a breathing effect continuously. Works only with variable fonts.",
	category: "fancy",
	badge: "new",
};

const seo: SEO = {
	title: "Breathing Text Component for Svelte",
	description:
		"Animate each letter between variable font settings to create a continuous breathing text effect in Svelte.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: [
		"Breathing Text",
		"Svelte Fancy Components",
		"Svelte 5",
		"Variable Font",
		"Motion SV",
	],
};

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed"],
	installCode: [
		{
			filename: "breathing-text.svelte",
			filecode: BreathingTextSvelteRaw,
			lang: "svelte",
			isExpand: true,
		},
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
	],
	folderStructure: `src/
└── lib/
    └── components/
        └── fancy/
            └── breathing-text/
                ├── breathing-text.svelte
                └── index.ts`,
};

export const data: ComponentDoc = {
	...meta,
	preview: Preview,
	previewCode: {
		filename: "preview.svelte",
		filecode: PreviewCodeRaw,
		lang: "svelte",
		hideLines: true,
	},
	previewClass: "p-0",
	installBlock,
	originalDocsUrl: "https://www.fancycomponents.dev/docs/components/text/breathing-text",
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { BreathingText } from "#lib/components/fancy/breathing-text/index.js";
</script>

<BreathingText
	fromFontVariationSettings="'wght' 100"
	toFontVariationSettings="'wght' 800"
>
	Breathe slowly
</BreathingText>`,
			lang: "svelte",
		},
	},
	examples: [],
	seo,
	props: [
		{
			props: [
				{
					name: "children",
					type: "Snippet",
					description: "Text displayed and animated by the component.",
				},
				{
					name: "as",
					type: "keyof SvelteHTMLElements",
					default: '"span"',
					description: "HTML element rendered by the component.",
				},
				{
					name: "fromFontVariationSettings",
					type: "string",
					required: true,
					description: "Font variation settings used at the start of the animation.",
				},
				{
					name: "toFontVariationSettings",
					type: "string",
					required: true,
					description: "Font variation settings used at the other end of the animation.",
				},
				{
					name: "transition",
					type: "Transition",
					description: "Motion transition applied to each letter.",
				},
				{
					name: "staggerDuration",
					type: "number",
					default: "0.1",
					description: "Delay in seconds between consecutive letters.",
				},
				{
					name: "staggerFrom",
					type: '"first" | "last" | "center" | number',
					default: '"first"',
					description: "Letter or position from which the stagger begins.",
				},
				{
					name: "repeatDelay",
					type: "number",
					default: "0.1",
					description: "Delay in seconds between repeated animation cycles.",
				},
				{
					name: "class",
					type: "ClassValue",
					default: "undefined",
					description: "Classes merged onto the text wrapper.",
				},
			],
		},
	],
};

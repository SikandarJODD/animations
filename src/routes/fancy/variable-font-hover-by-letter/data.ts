import IndexTsRaw from "#lib/components/fancy/variable-font-hover-by-letter/index.ts?raw";
import VariableFontHoverByLetterSvelteRaw from "#lib/components/fancy/variable-font-hover-by-letter/variable-font-hover-by-letter.svelte?raw";

import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "variable-font-hover-by-letter",
	title: "Variable Font Hover By Letter",
	description:
		"A text component that animates the font variation settings of letters. Works only with variable fonts.",
	category: "fancy",
	badge: "new",
};

const seo: SEO = {
	title: "Variable Font Hover By Letter Component for Svelte",
	description:
		"Animate variable-font settings letter by letter in a configurable stagger order on hover in Svelte.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: [
		"Variable Font Hover By Letter",
		"Svelte 5",
		"Variable Font",
		"Text Hover",
		"Motion SV",
	],
};

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed"],
	installCode: [
		{
			filename: "variable-font-hover-by-letter.svelte",
			filecode: VariableFontHoverByLetterSvelteRaw,
			lang: "svelte",
			isExpand: true,
		},
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
	],
	folderStructure: `src/
└── lib/
    └── components/
        └── fancy/
            └── variable-font-hover-by-letter/
                ├── variable-font-hover-by-letter.svelte
                └── index.ts`,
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
	originalDocsUrl:
		"https://www.fancycomponents.dev/docs/components/text/variable-font-hover-by-letter",
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { VariableFontHoverByLetter } from "#lib/components/fancy/variable-font-hover-by-letter/index.js";
</script>

<VariableFontHoverByLetter
	label="Hover this text"
	fromFontVariationSettings="'wght' 400, 'slnt' 0"
	toFontVariationSettings="'wght' 900, 'slnt' -10"
	staggerFrom="first"
/>`,
			lang: "svelte",
		},
	},
	examples: [],
	seo,
	props: [
		{
			props: [
				{
					name: "label",
					type: "string",
					required: true,
					description: "Text split into individually animated letters.",
				},
				{
					name: "fromFontVariationSettings",
					type: "string",
					default: "\"'wght' 400, 'slnt' 0\"",
					description: "Font variation settings used before hover.",
				},
				{
					name: "toFontVariationSettings",
					type: "string",
					default: "\"'wght' 900, 'slnt' -10\"",
					description: "Font variation settings used while hovered.",
				},
				{
					name: "transition",
					type: "AnimationOptions",
					description: "Motion transition applied to each letter.",
				},
				{
					name: "staggerDuration",
					type: "number",
					default: "0.03",
					description: "Delay in seconds between consecutive letters.",
				},
				{
					name: "staggerFrom",
					type: '"first" | "last" | "center" | number',
					default: '"first"',
					description: "Letter or position from which the stagger begins.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Classes merged onto the text wrapper.",
				},
			],
		},
	],
};

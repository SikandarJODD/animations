import IndexTsRaw from "#lib/components/fancy/variable-font-cursor-proximity/index.ts?raw";
import VariableFontCursorProximitySvelteRaw from "#lib/components/fancy/variable-font-cursor-proximity/variable-font-cursor-proximity.svelte?raw";
import UseMousePositionRaw from "#lib/hooks/use-mouse-position.svelte.ts?raw";

import type { Example } from "#lib/types/examples.js";
import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import Falloff from "./examples/falloff.svelte";
import FalloffRaw from "./examples/falloff.svelte?raw";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "variable-font-cursor-proximity",
	title: "Variable Font Cursor Proximity",
	description:
		"A text component that animates the font variation settings of letters based on the cursor proximity. Works only with variable fonts.",
	category: "fancy",
	badge: "new",
};

const seo: SEO = {
	title: "Variable Font Cursor Proximity Component for Svelte",
	description:
		"Animate each character's variable-font settings according to its distance from the cursor in Svelte.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: [
		"Variable Font Cursor Proximity",
		"Svelte 5",
		"Variable Font",
		"Cursor Proximity",
		"Motion SV",
	],
};

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed"],
	installCode: [
		{
			filename: "variable-font-cursor-proximity.svelte",
			filecode: VariableFontCursorProximitySvelteRaw,
			lang: "svelte",
			isExpand: true,
		},
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
		{
			filename: "use-mouse-position.svelte.ts",
			filecode: UseMousePositionRaw,
			lang: "typescript",
		},
	],
	folderStructure: `src/
└── lib/
    ├── components/
    │   └── fancy/
    │       └── variable-font-cursor-proximity/
    │           ├── variable-font-cursor-proximity.svelte
    │           └── index.ts
    └── hooks/
        └── use-mouse-position.svelte.ts`,
};

const examples: Example[] = [
	{
		name: "Falloff",
		description: "Use an exponential falloff to create a tighter response around the cursor.",
		preview: Falloff,
		previewClass: "p-0",
		code: {
			filename: "falloff.svelte",
			filecode: FalloffRaw,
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
	originalDocsUrl:
		"https://www.fancycomponents.dev/docs/components/text/variable-font-cursor-proximity",
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { VariableFontCursorProximity } from "#lib/components/fancy/variable-font-cursor-proximity/index.js";

	let containerRef = $state<HTMLDivElement | null>(null);
</script>

<div bind:this={containerRef} class="h-80">
	<VariableFontCursorProximity
		{containerRef}
		fromFontVariationSettings="'wght' 400, 'slnt' 0"
		toFontVariationSettings="'wght' 900, 'slnt' -10"
		radius={160}
	>
		Move near this text
	</VariableFontCursorProximity>
</div>`,
			lang: "svelte",
		},
	},
	examples,
	seo,
	props: [
		{
			props: [
				{
					name: "children",
					type: "Snippet",
					description: "Text split into individually animated letters.",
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
					description: "Font variation settings used outside the proximity radius.",
				},
				{
					name: "toFontVariationSettings",
					type: "string",
					required: true,
					description: "Font variation settings used at the center of a letter.",
				},
				{
					name: "containerRef",
					type: "HTMLElement | SVGElement | null",
					required: true,
					description: "Element whose bounds the cursor position is measured against.",
				},
				{
					name: "radius",
					type: "number",
					default: "50",
					description: "Distance in pixels over which the cursor affects each letter.",
				},
				{
					name: "falloff",
					type: '"linear" | "exponential" | "gaussian"',
					default: '"linear"',
					description: "Curve used to reduce the effect as distance increases.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Classes merged onto the text wrapper.",
				},
				{
					name: "ref",
					type: "HTMLElement | null",
					default: "null",
					description: "Bindable reference to the rendered root element.",
				},
			],
		},
	],
};

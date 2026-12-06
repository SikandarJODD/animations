import IndexTsRaw from "#lib/components/fancy/variable-font-and-cursor/index.ts?raw";
import VariableFontAndCursorSvelteRaw from "#lib/components/fancy/variable-font-and-cursor/variable-font-and-cursor.svelte?raw";
import UseMousePositionRaw from "#lib/hooks/use-mouse-position.svelte.ts?raw";

import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "variable-font-and-cursor",
	title: "Variable Font And Cursor",
	description:
		"A text component that animates the font variation settings based on the cursor position. Works only with variable fonts.",
	category: "fancy",
	badge: "new",
};

const seo: SEO = {
	title: "Variable Font And Cursor Component for Svelte",
	description:
		"Map horizontal and vertical cursor position to configurable variable-font axes in Svelte.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: ["Variable Font And Cursor", "Svelte 5", "Variable Font", "Cursor", "Motion SV"],
};

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv"],
	installCode: [
		{
			filename: "variable-font-and-cursor.svelte",
			filecode: VariableFontAndCursorSvelteRaw,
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
    │       └── variable-font-and-cursor/
    │           ├── variable-font-and-cursor.svelte
    │           └── index.ts
    └── hooks/
        └── use-mouse-position.svelte.ts`,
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
		"https://www.fancycomponents.dev/docs/components/text/variable-font-and-cursor",
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { VariableFontAndCursor } from "#lib/components/fancy/variable-font-and-cursor/index.js";

	let containerRef = $state<HTMLDivElement | null>(null);
</script>

<div bind:this={containerRef} class="h-80">
	<VariableFontAndCursor
		{containerRef}
		fontVariationMapping={{
			x: { name: "slnt", min: 0, max: -10 },
			y: { name: "wght", min: 100, max: 900 },
		}}
	>
		Move your cursor
	</VariableFontAndCursor>
</div>`,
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
					description: "Text whose variable-font axes respond to the cursor.",
				},
				{
					name: "as",
					type: "keyof SvelteHTMLElements",
					default: '"span"',
					description: "HTML element rendered by the component.",
				},
				{
					name: "fontVariationMapping",
					type: "FontVariationMapping",
					required: true,
					description: "Variable-font axis and range mapped to each cursor coordinate.",
				},
				{
					name: "containerRef",
					type: "HTMLElement | SVGElement | null",
					required: true,
					description: "Element whose bounds are used to normalize the cursor position.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Classes merged onto the animated text wrapper.",
				},
			],
		},
	],
};

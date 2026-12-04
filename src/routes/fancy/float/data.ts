import FloatSvelteRaw from "#lib/components/fancy/float/float.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/float/index.ts?raw";

import type { Example } from "#lib/types/examples.js";
import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import FloatOffset from "./examples/float-offset.svelte";
import FloatOffsetRaw from "./examples/float-offset.svelte?raw";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "float",
	title: "Float",
	description: "Make any element gently float and rotate in three dimensions.",
	category: "fancy",
	badge: "new",
};

const seo: SEO = {
	title: "Float Component for Svelte",
	description:
		"Add configurable three-dimensional floating motion to images, text, and other elements in Svelte.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: [
		"Float Animation",
		"Floating Element",
		"Svelte Fancy Components",
		"Svelte 5",
		"Motion SV",
	],
};

const examples: Example[] = [
	{
		name: "Float Offset",
		description:
			"Desynchronize multiple elements with individual offsets, amplitudes, and speeds.",
		preview: FloatOffset,
		code: {
			filename: "float-offset.svelte",
			filecode: FloatOffsetRaw,
			lang: "svelte",
		},
		previewClass: "p-0",
	},
];

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed"],
	installCode: [
		{
			filename: "float.svelte",
			filecode: FloatSvelteRaw,
			lang: "svelte",
			isExpand: true,
		},
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
	],
	folderStructure: `src/
└── lib/
    └── components/
        └── fancy/
            └── float/
                ├── float.svelte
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
	originalDocsUrl: "https://www.fancycomponents.dev/docs/components/blocks/float",
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { Float } from "#lib/components/fancy/float/index.js";
</script>

<Float speed={0.5} amplitude={[10, 30, 30]} rotationRange={[15, 15, 7.5]}>
	<div class="size-40 rounded-2xl bg-blue-600"></div>
</Float>`,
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
					description: "Element that receives the floating transform.",
				},
				{
					name: "speed",
					type: "number",
					default: "0.5",
					description: "Rate at which the floating motion advances.",
				},
				{
					name: "amplitude",
					type: "[number, number, number]",
					default: "[10, 30, 30]",
					description: "Maximum translation on the x, y, and z axes in pixels.",
				},
				{
					name: "rotationRange",
					type: "[number, number, number]",
					default: "[15, 15, 7.5]",
					description: "Maximum rotation around the x, y, and z axes in degrees.",
				},
				{
					name: "timeOffset",
					type: "number",
					default: "0",
					description: "Phase offset used to desynchronize multiple floating elements.",
				},
				{
					name: "class",
					type: "ClassValue",
					default: "undefined",
					description: "Classes merged onto the animated wrapper.",
				},
			],
		},
	],
};

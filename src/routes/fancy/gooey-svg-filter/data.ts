import GooeySvgFilterSvelteRaw from "#lib/components/fancy/gooey-svg-filter/gooey-svg-filter.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/gooey-svg-filter/index.ts?raw";

import type { Example } from "#lib/types/examples.js";
import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import FluidInterface from "./examples/fluid-interface.svelte";
import FluidInterfaceRaw from "./examples/fluid-interface.svelte?raw";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "gooey-svg-filter",
	title: "Gooey Svg Filter",
	description: "An SVG filter that blends nearby elements into a fluid, gooey surface.",
	category: "fancy",
};

const seo: SEO = {
	title: "Gooey Svg Filter",
	description:
		"Use a configurable SVG gooey filter to blend animated Svelte elements into fluid interfaces.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: ["Gooey SVG Filter", "Svelte", "SVG Filter", "Fluid Interface", "Fancy Components"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{
			filename: "gooey-svg-filter.svelte",
			filecode: GooeySvgFilterSvelteRaw,
			lang: "svelte",
			isExpand: true,
		},
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
	],
	folderStructure: `src/
└── lib/
    └── components/
        └── fancy/
            └── gooey-svg-filter/
                ├── gooey-svg-filter.svelte
                └── index.ts`,
};

const examples: Example[] = [
	{
		name: "Fluid Interface",
		preview: FluidInterface,
		previewClass: "p-0",
		code: { filename: "fluid-interface.svelte", filecode: FluidInterfaceRaw, lang: "svelte" },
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
	import { GooeySvgFilter } from "#lib/components/fancy/gooey-svg-filter/index.js";
</script>

<GooeySvgFilter id="gooey" strength={10} />

<div style:filter="url(#gooey)" class="flex gap-0">
	<div class="h-16 w-16 rounded-full bg-blue-500"></div>
	<div class="h-16 w-16 rounded-full bg-blue-500"></div>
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
					name: "id",
					type: "string",
					default: '"gooey-filter"',
					description: "Unique SVG filter ID used by CSS filter references.",
				},
				{
					name: "strength",
					type: "number",
					default: "10",
					description: "Blur strength used to merge nearby shapes.",
				},
			],
		},
	],
};

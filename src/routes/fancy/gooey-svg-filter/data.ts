import GooeySvgFilterSvelteRaw from "#lib/components/fancy/gooey-svg-filter/gooey-svg-filter.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/gooey-svg-filter/index.ts?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "gooey-svg-filter",
	title: "Gooey Svg Filter",
	description: "TODO: document Gooey Svg Filter.",
	category: "fancy",
};

const seo: SEO = {
	title: "Gooey Svg Filter",
	description: "TODO: add an SEO description for Gooey Svg Filter.",
	keywords: ["Svelte", "Gooey Svg Filter", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "gooey-svg-filter.svelte", filecode: GooeySvgFilterSvelteRaw, lang: "svelte", isExpand: true, },
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- gooey-svg-filter/\n                |-- gooey-svg-filter.svelte\n                `-- index.ts",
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
	installBlock,
	examples: [],
	seo,
	props: [],
};

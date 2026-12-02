import IndexTsRaw from "#lib/components/fancy/scroll-and-swap/index.ts?raw";
import ScrollAndSwapSvelteRaw from "#lib/components/fancy/scroll-and-swap/scroll-and-swap.svelte?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "scroll-and-swap",
	title: "Scroll And Swap",
	description: "TODO: document Scroll And Swap.",
	category: "fancy",
};

const seo: SEO = {
	title: "Scroll And Swap",
	description: "TODO: add an SEO description for Scroll And Swap.",
	keywords: ["Svelte", "Scroll And Swap", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true, },
		{ filename: "scroll-and-swap.svelte", filecode: ScrollAndSwapSvelteRaw, lang: "svelte", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- scroll-and-swap/\n                |-- index.ts\n                `-- scroll-and-swap.svelte",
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

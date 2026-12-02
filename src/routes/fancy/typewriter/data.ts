import IndexTsRaw from "#lib/components/fancy/typewriter/index.ts?raw";
import TypewriterSvelteRaw from "#lib/components/fancy/typewriter/typewriter.svelte?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "typewriter",
	title: "Typewriter",
	description: "TODO: document Typewriter.",
	category: "fancy",
};

const seo: SEO = {
	title: "Typewriter",
	description: "TODO: add an SEO description for Typewriter.",
	keywords: ["Svelte", "Typewriter", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true, },
		{ filename: "typewriter.svelte", filecode: TypewriterSvelteRaw, lang: "svelte", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- typewriter/\n                |-- index.ts\n                `-- typewriter.svelte",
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

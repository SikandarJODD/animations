import BreathingTextSvelteRaw from "#lib/components/fancy/breathing-text/breathing-text.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/breathing-text/index.ts?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "breathing-text",
	title: "Breathing Text",
	description: "TODO: document Breathing Text.",
	category: "fancy",
};

const seo: SEO = {
	title: "Breathing Text",
	description: "TODO: add an SEO description for Breathing Text.",
	keywords: ["Svelte", "Breathing Text", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "breathing-text.svelte", filecode: BreathingTextSvelteRaw, lang: "svelte", isExpand: true, },
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- breathing-text/\n                |-- breathing-text.svelte\n                `-- index.ts",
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

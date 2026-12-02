import CirclingElementsSvelteRaw from "#lib/components/fancy/circling-elements/circling-elements.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/circling-elements/index.ts?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "circling-elements",
	title: "Circling Elements",
	description: "TODO: document Circling Elements.",
	category: "fancy",
};

const seo: SEO = {
	title: "Circling Elements",
	description: "TODO: add an SEO description for Circling Elements.",
	keywords: ["Svelte", "Circling Elements", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "circling-elements.svelte", filecode: CirclingElementsSvelteRaw, lang: "svelte", isExpand: true, },
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- circling-elements/\n                |-- circling-elements.svelte\n                `-- index.ts",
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

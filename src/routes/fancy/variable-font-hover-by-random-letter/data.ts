import IndexTsRaw from "#lib/components/fancy/variable-font-hover-by-random-letter/index.ts?raw";
import VariableFontHoverByRandomLetterSvelteRaw from "#lib/components/fancy/variable-font-hover-by-random-letter/variable-font-hover-by-random-letter.svelte?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "variable-font-hover-by-random-letter",
	title: "Variable Font Hover By Random Letter",
	description: "TODO: document Variable Font Hover By Random Letter.",
	category: "fancy",
};

const seo: SEO = {
	title: "Variable Font Hover By Random Letter",
	description: "TODO: add an SEO description for Variable Font Hover By Random Letter.",
	keywords: ["Svelte", "Variable Font Hover By Random Letter", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true, },
		{ filename: "variable-font-hover-by-random-letter.svelte", filecode: VariableFontHoverByRandomLetterSvelteRaw, lang: "svelte", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- variable-font-hover-by-random-letter/\n                |-- index.ts\n                `-- variable-font-hover-by-random-letter.svelte",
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

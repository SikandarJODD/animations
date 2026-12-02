import IndexTsRaw from "#lib/components/fancy/variable-font-hover-by-letter/index.ts?raw";
import VariableFontHoverByLetterSvelteRaw from "#lib/components/fancy/variable-font-hover-by-letter/variable-font-hover-by-letter.svelte?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "variable-font-hover-by-letter",
	title: "Variable Font Hover By Letter",
	description: "TODO: document Variable Font Hover By Letter.",
	category: "fancy",
};

const seo: SEO = {
	title: "Variable Font Hover By Letter",
	description: "TODO: add an SEO description for Variable Font Hover By Letter.",
	keywords: ["Svelte", "Variable Font Hover By Letter", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true, },
		{ filename: "variable-font-hover-by-letter.svelte", filecode: VariableFontHoverByLetterSvelteRaw, lang: "svelte", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- variable-font-hover-by-letter/\n                |-- index.ts\n                `-- variable-font-hover-by-letter.svelte",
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

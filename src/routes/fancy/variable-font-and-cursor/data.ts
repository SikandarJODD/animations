import IndexTsRaw from "#lib/components/fancy/variable-font-and-cursor/index.ts?raw";
import VariableFontAndCursorSvelteRaw from "#lib/components/fancy/variable-font-and-cursor/variable-font-and-cursor.svelte?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "variable-font-and-cursor",
	title: "Variable Font And Cursor",
	description: "TODO: document Variable Font And Cursor.",
	category: "fancy",
};

const seo: SEO = {
	title: "Variable Font And Cursor",
	description: "TODO: add an SEO description for Variable Font And Cursor.",
	keywords: ["Svelte", "Variable Font And Cursor", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true, },
		{ filename: "variable-font-and-cursor.svelte", filecode: VariableFontAndCursorSvelteRaw, lang: "svelte", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- variable-font-and-cursor/\n                |-- index.ts\n                `-- variable-font-and-cursor.svelte",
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

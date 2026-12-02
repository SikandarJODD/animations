import IndexTsRaw from "#lib/components/fancy/variable-font-cursor-proximity/index.ts?raw";
import VariableFontCursorProximitySvelteRaw from "#lib/components/fancy/variable-font-cursor-proximity/variable-font-cursor-proximity.svelte?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "variable-font-cursor-proximity",
	title: "Variable Font Cursor Proximity",
	description: "TODO: document Variable Font Cursor Proximity.",
	category: "fancy",
};

const seo: SEO = {
	title: "Variable Font Cursor Proximity",
	description: "TODO: add an SEO description for Variable Font Cursor Proximity.",
	keywords: ["Svelte", "Variable Font Cursor Proximity", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true, },
		{ filename: "variable-font-cursor-proximity.svelte", filecode: VariableFontCursorProximitySvelteRaw, lang: "svelte", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- variable-font-cursor-proximity/\n                |-- index.ts\n                `-- variable-font-cursor-proximity.svelte",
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

import DragElementsSvelteRaw from "#lib/components/fancy/drag-elements/drag-elements.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/drag-elements/index.ts?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "drag-elements",
	title: "Drag Elements",
	description: "TODO: document Drag Elements.",
	category: "fancy",
};

const seo: SEO = {
	title: "Drag Elements",
	description: "TODO: add an SEO description for Drag Elements.",
	keywords: ["Svelte", "Drag Elements", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "drag-elements.svelte", filecode: DragElementsSvelteRaw, lang: "svelte", isExpand: true, },
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- drag-elements/\n                |-- drag-elements.svelte\n                `-- index.ts",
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

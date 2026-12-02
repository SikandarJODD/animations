import IndexTsRaw from "#lib/components/fancy/stacking-cards/index.ts?raw";
import StackingCardItemSvelteRaw from "#lib/components/fancy/stacking-cards/stacking-card-item.svelte?raw";
import StackingCardsSvelteRaw from "#lib/components/fancy/stacking-cards/stacking-cards.svelte?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "stacking-cards",
	title: "Stacking Cards",
	description: "TODO: document Stacking Cards.",
	category: "fancy",
};

const seo: SEO = {
	title: "Stacking Cards",
	description: "TODO: add an SEO description for Stacking Cards.",
	keywords: ["Svelte", "Stacking Cards", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true, },
		{ filename: "stacking-card-item.svelte", filecode: StackingCardItemSvelteRaw, lang: "svelte", },
		{ filename: "stacking-cards.svelte", filecode: StackingCardsSvelteRaw, lang: "svelte", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- stacking-cards/\n                |-- index.ts\n                |-- stacking-card-item.svelte\n                `-- stacking-cards.svelte",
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

import IndexTsRaw from "#lib/components/fancy/number-ticker/index.ts?raw";
import NumberTickerSvelteRaw from "#lib/components/fancy/number-ticker/number-ticker.svelte?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "number-ticker",
	title: "Number Ticker",
	description: "TODO: document Number Ticker.",
	category: "fancy",
};

const seo: SEO = {
	title: "Number Ticker",
	description: "TODO: add an SEO description for Number Ticker.",
	keywords: ["Svelte", "Number Ticker", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true, },
		{ filename: "number-ticker.svelte", filecode: NumberTickerSvelteRaw, lang: "svelte", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- number-ticker/\n                |-- index.ts\n                `-- number-ticker.svelte",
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

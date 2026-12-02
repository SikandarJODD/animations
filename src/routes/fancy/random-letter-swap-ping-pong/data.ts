import IndexTsRaw from "#lib/components/fancy/random-letter-swap-ping-pong/index.ts?raw";
import RandomLetterSwapPingPongSvelteRaw from "#lib/components/fancy/random-letter-swap-ping-pong/random-letter-swap-ping-pong.svelte?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "random-letter-swap-ping-pong",
	title: "Random Letter Swap Ping Pong",
	description: "TODO: document Random Letter Swap Ping Pong.",
	category: "fancy",
};

const seo: SEO = {
	title: "Random Letter Swap Ping Pong",
	description: "TODO: add an SEO description for Random Letter Swap Ping Pong.",
	keywords: ["Svelte", "Random Letter Swap Ping Pong", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true, },
		{ filename: "random-letter-swap-ping-pong.svelte", filecode: RandomLetterSwapPingPongSvelteRaw, lang: "svelte", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- random-letter-swap-ping-pong/\n                |-- index.ts\n                `-- random-letter-swap-ping-pong.svelte",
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

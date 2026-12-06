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
	packages: ["motion-sv", "runed"],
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
	props: [
		{
			props: [
				{
					name: "label",
					type: "string",
					required: true,
					description: "Text split into individually animated letters.",
				},
				{
					name: "reverse",
					type: "boolean",
					default: "true",
					description: "Reverses the vertical direction of the letter swap.",
				},
				{
					name: "transition",
					type: "AnimationOptions",
					description: "Motion transition used for both letter layers.",
				},
				{
					name: "staggerDuration",
					type: "number",
					default: "0.02",
					description: "Delay in seconds between letters in the shuffled order.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Classes merged onto the outer span.",
				},
			],
		},
	],
};

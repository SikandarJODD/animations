import IndexTsRaw from "#lib/components/fancy/letter-swap-ping-pong/index.ts?raw";
import LetterSwapPingPongSvelteRaw from "#lib/components/fancy/letter-swap-ping-pong/letter-swap-ping-pong.svelte?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "letter-swap-ping-pong",
	title: "Letter Swap Ping Pong",
	description: "TODO: document Letter Swap Ping Pong.",
	category: "fancy",
};

const seo: SEO = {
	title: "Letter Swap Ping Pong",
	description: "TODO: add an SEO description for Letter Swap Ping Pong.",
	keywords: ["Svelte", "Letter Swap Ping Pong", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed"],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true, },
		{ filename: "letter-swap-ping-pong.svelte", filecode: LetterSwapPingPongSvelteRaw, lang: "svelte", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- letter-swap-ping-pong/\n                |-- index.ts\n                `-- letter-swap-ping-pong.svelte",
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
					default: "0.03",
					description: "Delay in seconds between consecutive letters.",
				},
				{
					name: "staggerFrom",
					type: '"first" | "last" | "center" | number',
					default: '"first"',
					description: "Letter or position from which the stagger begins.",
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

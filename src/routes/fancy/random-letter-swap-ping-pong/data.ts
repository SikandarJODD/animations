import IndexTsRaw from "#lib/components/fancy/random-letter-swap-ping-pong/index.ts?raw";
import RandomLetterSwapPingPongSvelteRaw from "#lib/components/fancy/random-letter-swap-ping-pong/random-letter-swap-ping-pong.svelte?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "random-letter-swap-ping-pong",
	title: "Random Letter Swap Ping Pong",
	description:
		"Swap letters vertically in a randomized order on hover and restore them in the same shuffled sequence.",
	category: "fancy",
	badge: "new",
};

const seo: SEO = {
	title: "Random Letter Swap Ping Pong Component for Svelte",
	description:
		"Create randomized vertical letter-swap hover animations that return in a consistent shuffled order.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: [
		"Random Letter Swap Ping Pong",
		"Svelte Text Animation",
		"Svelte Hover Effect",
		"Svelte 5",
		"Motion SV",
	],
};

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed"],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true },
		{
			filename: "random-letter-swap-ping-pong.svelte",
			filecode: RandomLetterSwapPingPongSvelteRaw,
			lang: "svelte",
		},
	],
	folderStructure:
		"src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- random-letter-swap-ping-pong/\n                |-- index.ts\n                `-- random-letter-swap-ping-pong.svelte",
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
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { RandomLetterSwapPingPong } from "#lib/components/fancy/random-letter-swap-ping-pong/index.js";
</script>

<RandomLetterSwapPingPong label="Discover" staggerDuration={0.025} />`,
			lang: "svelte",
		},
	},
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

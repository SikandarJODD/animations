import LetterSwapRaw from "#lib/components/fancy/letter-swap/letter-swap.svelte?raw";
import LetterSwapPingPongRaw from "#lib/components/fancy/letter-swap-ping-pong/letter-swap-ping-pong.svelte?raw";
import IndexTsPingPongRaw from "#lib/components/fancy/letter-swap-ping-pong/index.ts?raw";
import IndexTsRaw from "#lib/components/fancy/letter-swap/index.ts?raw";
import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import Preview from "./examples/preview.svelte";
import PreviewRaw from "./examples/preview.svelte?raw";
import type { Example } from "#lib/types/examples.js";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "underline-animation",
	title: "Underline Animation",
	description: "A component that animates a text underline.",
	category: "fancy",
	badge: "new",
};

const seo: SEO = {
	title: "Underline Animation Component for Svelte",
	description:
		"Learn how to use the Underline Animation Fancy component in Svelte for staggered hover-driven underline animations.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: [
		"Underline Animation",
		"Svelte Fancy Components",
		"Fancy Components",
		"Svelte 5",
		"Motion SV",
		"Letter Animation",
		"Hover Text Effect",
	],
};

let examples: Example[] = [];

export const data: ComponentDoc = {
	...meta,
	seo,
	preview: Preview,
	previewClass: "p-0",
	previewCode: {
		filename: "preview.svelte",
		filecode: PreviewRaw,
		lang: "svelte",
	},
};

// Letter Swap Installation
export const letterSwapInstallation: InstallComponentDocs = {
	packages: ["motion-sv"],
	installCode: [
		{
			filename: "letter-swap.svelte",
			filecode: LetterSwapRaw,
			lang: "svelte",
			isExpand: true,
		},
		{
			filename: "index.ts",
			filecode: IndexTsRaw,
			lang: "typescript",
		},
	],
	folderStructure: `src/
└── lib/
    └── components/
        └── fancy/
            └── letter-swap/
                ├── letter-swap.svelte
                └── index.ts`,
};
// Letter Swap Ping Pong Installation
export const letterSwapPingPongInstallation: InstallComponentDocs = {
	packages: ["motion-sv"],
	installCode: [
		{
			filename: "letter-swap-ping-pong.svelte",
			filecode: LetterSwapPingPongRaw,
			lang: "svelte",
			isExpand: true,
		},
		{
			filename: "index.ts",
			filecode: IndexTsPingPongRaw,
			lang: "typescript",
		},
	],
	folderStructure: `src/
└── lib/
    └── components/
        └── fancy/
            └── letter-swap/
                ├── letter-swap-ping-pong.svelte
                └── index.ts`,
};

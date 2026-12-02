import BoxCarouselSvelteRaw from "#lib/components/fancy/box-carousel/box-carousel.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/box-carousel/index.ts?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "box-carousel",
	title: "Box Carousel",
	description: "TODO: document Box Carousel.",
	category: "fancy",
};

const seo: SEO = {
	title: "Box Carousel",
	description: "TODO: add an SEO description for Box Carousel.",
	keywords: ["Svelte", "Box Carousel", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "box-carousel.svelte", filecode: BoxCarouselSvelteRaw, lang: "svelte", isExpand: true, },
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- box-carousel/\n                |-- box-carousel.svelte\n                `-- index.ts",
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

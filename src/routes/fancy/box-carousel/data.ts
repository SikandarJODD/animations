import BoxCarouselSvelteRaw from "#lib/components/fancy/box-carousel/box-carousel.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/box-carousel/index.ts?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { Example } from "#lib/types/examples.ts";
import type { SEO } from "#lib/types/seo.ts";
import AutoPlay from "./examples/auto-play.svelte";
import AutoPlayRaw from "./examples/auto-play.svelte?raw";
import MixedMedia from "./examples/mixed-media.svelte";
import MixedMediaRaw from "./examples/mixed-media.svelte?raw";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "box-carousel",
	title: "Box Carousel",
	description:
		"A 3D carousel component that displays items in a rotating box/cube layout with drag support and smooth animations.",
	category: "fancy",
};

const seo: SEO = {
	title: "3D Box Carousel for Svelte",
	description:
		"A responsive Svelte 3D box carousel for images and videos with drag controls, autoplay, keyboard navigation, and smooth cube animations.",
	keywords: [
		"Svelte",
		"Svelte 5",
		"3D Carousel",
		"Box Carousel",
		"Cube Carousel",
		"Motion SV",
		"Fancy Components",
	],
};

const examples: Example[] = [
	{
		name: "Auto Play",
		description: "Rotate through the carousel automatically on a timed interval.",
		preview: AutoPlay,
		code: {
			filename: "auto-play.svelte",
			filecode: AutoPlayRaw,
			lang: "svelte",
		},
		previewClass: "p-0",
	},
	{
		name: "Mixed Media Support",
		description: "Display images and autoplaying videos together in the same rotating carousel.",
		preview: MixedMedia,
		code: {
			filename: "mixed-media.svelte",
			filecode: MixedMediaRaw,
			lang: "svelte",
		},
		previewClass: "p-0",
	},
];

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed"],
	installCode: [
		{
			filename: "box-carousel.svelte",
			filecode: BoxCarouselSvelteRaw,
			lang: "svelte",
			isExpand: true,
		},
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
	],
	folderStructure:
		"src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- box-carousel/\n                |-- box-carousel.svelte\n                `-- index.ts",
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
	previewClass: "p-0",
	installBlock,
	originalDocsUrl: "https://www.fancycomponents.dev/docs/components/carousel/box-carousel",
	examples,
	seo,
	props: [],
};

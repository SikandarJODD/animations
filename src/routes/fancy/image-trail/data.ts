import ImageTrailItemSvelteRaw from "#lib/components/fancy/image-trail/image-trail-item.svelte?raw";
import ImageTrailSvelteRaw from "#lib/components/fancy/image-trail/image-trail.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/image-trail/index.ts?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "image-trail",
	title: "Image Trail",
	description: "TODO: document Image Trail.",
	category: "fancy",
};

const seo: SEO = {
	title: "Image Trail",
	description: "TODO: add an SEO description for Image Trail.",
	keywords: ["Svelte", "Image Trail", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "image-trail-item.svelte", filecode: ImageTrailItemSvelteRaw, lang: "svelte", isExpand: true, },
		{ filename: "image-trail.svelte", filecode: ImageTrailSvelteRaw, lang: "svelte", },
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- image-trail/\n                |-- image-trail-item.svelte\n                |-- image-trail.svelte\n                `-- index.ts",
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

import DitherColorsTsRaw from "#lib/components/magic/dither/dither-colors.ts?raw";
import DitherControllerTsRaw from "#lib/components/magic/dither/dither-controller.ts?raw";
import DitherMediaTsRaw from "#lib/components/magic/dither/dither-media.ts?raw";
import DitherPatternsTsRaw from "#lib/components/magic/dither/dither-patterns.ts?raw";
import DitherRendererTsRaw from "#lib/components/magic/dither/dither-renderer.ts?raw";
import DitherShadersTsRaw from "#lib/components/magic/dither/dither-shaders.ts?raw";
import DitherSvelteRaw from "#lib/components/magic/dither/dither.svelte?raw";
import IndexTsRaw from "#lib/components/magic/dither/index.ts?raw";
import TypesTsRaw from "#lib/components/magic/dither/types.ts?raw";
import WebglHubTsRaw from "#lib/components/magic/dither/webgl-hub.ts?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "dither",
	title: "Dither",
	description:
		"An animated layer of Bayer-dithered square dots. Pick one of 17 patterns, dither an image or a video, or write your own GLSL field, in your theme colors.",
	category: "magic",
};

const seo: SEO = {
	title: "Dither",
	description:
		"An animated layer of Bayer-dithered square dots. Pick one of 17 patterns, dither an image or a video, or write your own GLSL field, in your theme colors.",
	keywords: ["Svelte", "Dither", "Magic"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{
			filename: "dither-colors.ts",
			filecode: DitherColorsTsRaw,
			lang: "typescript",
			isExpand: true,
		},
		{ filename: "dither-controller.ts", filecode: DitherControllerTsRaw, lang: "typescript" },
		{ filename: "dither-media.ts", filecode: DitherMediaTsRaw, lang: "typescript" },
		{ filename: "dither-patterns.ts", filecode: DitherPatternsTsRaw, lang: "typescript" },
		{ filename: "dither-renderer.ts", filecode: DitherRendererTsRaw, lang: "typescript" },
		{ filename: "dither-shaders.ts", filecode: DitherShadersTsRaw, lang: "typescript" },
		{ filename: "dither.svelte", filecode: DitherSvelteRaw, lang: "svelte" },
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
		{ filename: "types.ts", filecode: TypesTsRaw, lang: "typescript" },
		{ filename: "webgl-hub.ts", filecode: WebglHubTsRaw, lang: "typescript" },
	],
	folderStructure: `src/
└── lib/
    └── components/
        └── magic/
            └── dither/
                ├── dither.svelte
                ├── dither-controller.ts
                ├── dither-media.ts
                ├── dither-patterns.ts
                ├── dither-renderer.ts
                ├── dither-shaders.ts
				├── dither-colors.ts
				├── types.ts
				└── webgl-hub.ts
                └── index.ts`,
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
	examples: [],
	seo,
	props: [],
};

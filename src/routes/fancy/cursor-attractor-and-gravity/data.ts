import CursorAttractorAndGravitySvelteRaw from "#lib/components/fancy/cursor-attractor-and-gravity/cursor-attractor-and-gravity.svelte?raw";
import GravityContextSvelteTsRaw from "#lib/components/fancy/cursor-attractor-and-gravity/gravity-context.svelte.ts?raw";
import IndexTsRaw from "#lib/components/fancy/cursor-attractor-and-gravity/index.ts?raw";
import MatterBodySvelteRaw from "#lib/components/fancy/cursor-attractor-and-gravity/matter-body.svelte?raw";
import PolyDecompDTsRaw from "#lib/components/fancy/cursor-attractor-and-gravity/poly-decomp.d.ts?raw";
import TypesTsRaw from "#lib/components/fancy/cursor-attractor-and-gravity/types.ts?raw";
import UtilsCalculatePositionTsRaw from "#lib/components/fancy/cursor-attractor-and-gravity/utils/calculate-position.ts?raw";
import UtilsSvgPathToVerticesTsRaw from "#lib/components/fancy/cursor-attractor-and-gravity/utils/svg-path-to-vertices.ts?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "cursor-attractor-and-gravity",
	title: "Cursor Attractor And Gravity",
	description: "TODO: document Cursor Attractor And Gravity.",
	category: "fancy",
};

const seo: SEO = {
	title: "Cursor Attractor And Gravity",
	description: "TODO: add an SEO description for Cursor Attractor And Gravity.",
	keywords: ["Svelte", "Cursor Attractor And Gravity", "Fancy"],
};

const installBlock: InstallComponentDocs = {
	packages: [],
	installCode: [
		{ filename: "cursor-attractor-and-gravity.svelte", filecode: CursorAttractorAndGravitySvelteRaw, lang: "svelte", isExpand: true, },
		{ filename: "gravity-context.svelte.ts", filecode: GravityContextSvelteTsRaw, lang: "typescript", },
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", },
		{ filename: "matter-body.svelte", filecode: MatterBodySvelteRaw, lang: "svelte", },
		{ filename: "poly-decomp.d.ts", filecode: PolyDecompDTsRaw, lang: "typescript", },
		{ filename: "types.ts", filecode: TypesTsRaw, lang: "typescript", },
		{ filename: "utils/calculate-position.ts", filecode: UtilsCalculatePositionTsRaw, lang: "typescript", },
		{ filename: "utils/svg-path-to-vertices.ts", filecode: UtilsSvgPathToVerticesTsRaw, lang: "typescript", }
	],
	folderStructure: "src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- cursor-attractor-and-gravity/\n                |-- utils/\n                |   |-- calculate-position.ts\n                |   `-- svg-path-to-vertices.ts\n                |-- cursor-attractor-and-gravity.svelte\n                |-- gravity-context.svelte.ts\n                |-- index.ts\n                |-- matter-body.svelte\n                |-- poly-decomp.d.ts\n                `-- types.ts",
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

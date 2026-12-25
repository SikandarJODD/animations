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

import type { Example } from "#lib/types/examples.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import CardDemo from "./examples/card-demo.svelte";
import CardDemoRaw from "./examples/card-demo.svelte?raw";
import MouseInteraction from "./examples/mouse-interaction.svelte";
import MouseInteractionRaw from "./examples/mouse-interaction.svelte?raw";
import TextMask from "./examples/text-mask.svelte";
import TextMaskRaw from "./examples/text-mask.svelte?raw";
import ImageDither from "./examples/image-dither.svelte";
import ImageDitherRaw from "./examples/image-dither.svelte?raw";
import CustomShaderExample from "./examples/custom-shader-example.svelte";
import CustomShaderExampleRaw from "./examples/custom-shader-example.svelte?raw";
import DitherPatternsExample from "./examples/dither-patterns-example.svelte";
import DitherPatternsExampleRaw from "./examples/dither-patterns-example.svelte?raw";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

const description =
	"Dither is a Svelte 5 WebGL component for animated Bayer dithering. Use 17 built-in patterns, dither images and video, or write a custom GLSL shader.";

export const meta: ComponentMeta = {
	id: "dither",
	title: "Dither",
	description,
	category: "magic",
};

const seo: SEO = {
	title: "Svelte Dither Component",
	titleTemplate: "%s | Svelte Magic UI",
	description,
	keywords: [
		"Svelte Dither Component",
		"Svelte 5 dithering",
		"Svelte Magic UI",
		"WebGL dithering",
		"Bayer dithering",
		"Bayer matrix",
		"ordered dithering",
		"animated dither background",
		"WebGL background shader",
		"pixel dithering effect",
		"animated dot patterns",
		"image dithering",
		"video dithering",
		"custom GLSL shader",
		"dither text mask",
		"interactive pointer glow",
		"dither color palette",
		"open source Svelte components",
		"shadcn-svelte registry",
	],
};

const installBlock: InstallComponentDocs = {
	packages: ["runed", "cn"],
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
                ├── dither-colors.ts
                ├── dither-controller.ts
                ├── dither-media.ts
                ├── dither-patterns.ts
                ├── dither-renderer.ts
                ├── dither-shaders.ts
                ├── index.ts
                ├── types.ts
                └── webgl-hub.ts`,
};

const examples: Example[] = [
	{
		name: "Card Backgrounds",
		preview: CardDemo,
		code: { filename: "card-demo.svelte", filecode: CardDemoRaw, lang: "svelte" },
	},
	{
		name: "Pointer Glow",
		preview: MouseInteraction,
		code: {
			filename: "mouse-interaction.svelte",
			filecode: MouseInteractionRaw,
			lang: "svelte",
		},
		previewClass: "p-0",
	},
	{
		name: "Text Mask",
		preview: TextMask,
		code: { filename: "text-mask.svelte", filecode: TextMaskRaw, lang: "svelte" },
		previewClass: "p-0",
	},
	{
		name: "Image Dither",
		preview: ImageDither,
		code: { filename: "image-dither.svelte", filecode: ImageDitherRaw, lang: "svelte" },
		previewClass: "p-0",
	},
	{
		name: "Custom Shader",
		preview: CustomShaderExample,
		code: {
			filename: "custom-shader-example.svelte",
			filecode: CustomShaderExampleRaw,
			lang: "svelte",
		},
	},
	{
		name: "Built-in Patterns",
		preview: DitherPatternsExample,
		code: {
			filename: "dither-patterns-example.svelte",
			filecode: DitherPatternsExampleRaw,
			lang: "svelte",
		},
	},
];

export const cssVariables = [
	{ name: "--dither-low", description: "Dimmest color in the example palette." },
	{ name: "--dither-mid", description: "Middle color in the example palette." },
	{ name: "--dither-high", description: "Brightest color in the example palette." },
	{ name: "--dither-ground", description: "Fallback background for palette patterns." },
	{ name: "--dither-dot-color", description: "Fallback dot color." },
	{ name: "--dither-spacing", description: "Fallback distance between dots." },
];

export const cssVariablesTitle = "CSS variables";
export const cssVariablesUsage = 'colors="var(--dither-high)"';
export const cssVariablesInstruction =
	"Define a palette variable in CSS and pass it to Dither with";
export const cssVariablesFallback = "Dither sets the fallback variables automatically.";

export const cssVariablesExample = {
	filename: "dither-palette.svelte",
	lang: "svelte",
	hideLines: true,
	filecode: `<script lang="ts">
	import { Dither } from "#lib/components/magic/dither/index.js";
</script>

<div class="palette">
	<!-- List the colors from dimmest to brightest. -->
	<Dither colors={[
		"var(--dither-low)",
		"var(--dither-mid)",
		"var(--dither-high)",
	]} />
</div>

<style>
	.palette {
		/* Give Dither a box to fill. */
		position: relative;
		height: 12rem;
		--dither-low: #2e1065;
		--dither-mid: #7c3aed;
		--dither-high: #ede9fe;
	}
</style>`,
} as const;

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
	usage: {
		code: {
			filename: "usage.svelte",
			lang: "svelte",
			filecode: `<script lang="ts">
	import { Dither } from "#lib/components/magic/dither/index.js";
</script>

<div class="relative h-64 w-full overflow-hidden rounded-xl border">
	<Dither pattern="horizon" colors="var(--primary)" />
</div>`,
		},
	},
	guide: [
		{
			title: cssVariablesTitle,
			paragraphs: [
				cssVariables
					.map(({ name, description }) => `- \`${name}\` ${description}`)
					.join("\n"),
				`${cssVariablesInstruction} \`${cssVariablesUsage}\`. ${cssVariablesFallback}`,
			],
			code: cssVariablesExample,
		},
	],
	examples,
	seo,
	props: [
		{
			name: "Dither",
			desc: "Dither fills its nearest positioned parent. Choose one source from pattern, src, or shader.",
			props: [
				{
					name: "pattern",
					type: "DitherPattern",
					default: '"horizon"',
					description:
						"One of the 17 built-in presets listed in the Built-in Patterns example.",
				},
				{
					name: "src",
					type: "string",
					description:
						"Image or video URL. Brighter areas get more dots. Videos loop muted, and remote files must allow CORS.",
				},
				{
					name: "shader",
					type: "string",
					description:
						"GLSL with a float field(vec2 uv, float t) function that returns brightness from 0 to 1. UV starts at the bottom left, and t is animation time in seconds.",
				},
				{
					name: "colors",
					type: "string | readonly string[]",
					default: '"currentColor" or the preset palette',
					description:
						"A CSS color or a list of colors from dimmest to brightest. Accepts CSS variables and transparent.",
				},
				{
					name: "matrix",
					type: "2 | 4 | 8",
					default: "Preset size or 8",
					description: "Bayer matrix size. Smaller values create coarser bands.",
				},
				{
					name: "dotSize",
					type: "number",
					default: "1",
					description:
						"Dot size in CSS pixels, rounded to a whole number of device pixels.",
				},
				{
					name: "intensity",
					type: "number",
					default: "0.75",
					description: "Brightness of the field. Higher values fill more dots.",
				},
				{
					name: "speed",
					type: "number",
					default: "1",
					description:
						"Animation speed for patterns and shaders. Set to 0 to hold a frame.",
				},
				{
					name: "fps",
					type: "number",
					default: "30",
					description: "Frame rate cap for the animation.",
				},
				{
					name: "interactive",
					type: "boolean",
					default: "false",
					description: "Brightens dots around the pointer or an active touch.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Additional classes for the outer div.",
				},
				{
					name: "style",
					type: "string | null",
					description: "Inline styles for the outer div.",
				},
				{
					name: "ref",
					type: "HTMLDivElement | null",
					default: "null",
					description: "Use bind:ref to access the outer div.",
				},
			],
		},
	],
};

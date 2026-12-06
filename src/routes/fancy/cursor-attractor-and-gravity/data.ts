import CursorAttractorAndGravitySvelteRaw from "#lib/components/fancy/cursor-attractor-and-gravity/cursor-attractor-and-gravity.svelte?raw";
import GravityContextSvelteTsRaw from "#lib/components/fancy/cursor-attractor-and-gravity/gravity-context.svelte.ts?raw";
import IndexTsRaw from "#lib/components/fancy/cursor-attractor-and-gravity/index.ts?raw";
import MatterBodySvelteRaw from "#lib/components/fancy/cursor-attractor-and-gravity/matter-body.svelte?raw";
import PolyDecompDTsRaw from "#lib/components/fancy/cursor-attractor-and-gravity/poly-decomp.d.ts?raw";
import TypesTsRaw from "#lib/components/fancy/cursor-attractor-and-gravity/types.ts?raw";
import UtilsCalculatePositionTsRaw from "#lib/components/fancy/cursor-attractor-and-gravity/utils/calculate-position.ts?raw";
import UtilsSvgPathToVerticesTsRaw from "#lib/components/fancy/cursor-attractor-and-gravity/utils/svg-path-to-vertices.ts?raw";
import UseMousePositionRaw from "#lib/hooks/use-mouse-position.svelte.ts?raw";

import type { Example } from "#lib/types/examples.js";
import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import Repel from "./examples/repel.svelte";
import RepelRaw from "./examples/repel.svelte?raw";
import SvgBodies from "./examples/svg-bodies.svelte";
import SvgBodiesRaw from "./examples/svg-bodies.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "cursor-attractor-and-gravity",
	title: "Cursor Attractor And Gravity",
	description:
		"A set of wrapper components for creating physics-based attractors and gravity animations with Matter.js.",
	category: "fancy",
	badge: "new",
};

const seo: SEO = {
	title: "Cursor Attractor and Gravity Component for Svelte",
	description:
		"Create cursor-driven attractor, repulsion, and gravity animations in Svelte with Matter.js physics bodies.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: [
		"Cursor Attractor",
		"Gravity Animation",
		"Svelte Fancy Components",
		"Svelte 5",
		"Matter.js",
		"Motion SV",
	],
};

const examples: Example[] = [
	{
		name: "Cursor Repel",
		description:
			"Repel a field of image bodies while gravity pulls them toward an attractor point.",
		preview: Repel,
		code: {
			filename: "repel.svelte",
			filecode: RepelRaw,
			lang: "svelte",
		},
		previewClass: "p-0",
		showRetry: true,
	},
	{
		name: "SVG Bodies",
		description: "Use SVG paths as physics bodies and toggle the Matter.js debug renderer.",
		preview: SvgBodies,
		code: {
			filename: "svg-bodies.svelte",
			filecode: SvgBodiesRaw,
			lang: "svelte",
		},
		previewClass: "p-0",
		showRetry: true,
	},
];

const installBlock: InstallComponentDocs = {
	packages: [
		"@types/matter-js",
		"matter-js",
		"motion-sv",
		"poly-decomp",
		"runed",
		"svg-path-commander",
	],
	installCode: [
		{
			filename: "cursor-attractor-and-gravity.svelte",
			filecode: CursorAttractorAndGravitySvelteRaw,
			lang: "svelte",
			isExpand: true,
		},
		{
			filename: "gravity-context.svelte.ts",
			filecode: GravityContextSvelteTsRaw,
			lang: "typescript",
		},
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
		{ filename: "matter-body.svelte", filecode: MatterBodySvelteRaw, lang: "svelte" },
		{ filename: "poly-decomp.d.ts", filecode: PolyDecompDTsRaw, lang: "typescript" },
		{ filename: "types.ts", filecode: TypesTsRaw, lang: "typescript" },
		{
			filename: "utils/calculate-position.ts",
			filecode: UtilsCalculatePositionTsRaw,
			lang: "typescript",
		},
		{
			filename: "utils/svg-path-to-vertices.ts",
			filecode: UtilsSvgPathToVerticesTsRaw,
			lang: "typescript",
		},
		{
			filename: "use-mouse-position.svelte.ts",
			filecode: UseMousePositionRaw,
			lang: "typescript",
		},
	],
	folderStructure: `src/
└── lib/
    ├── components/
    │   └── fancy/
    │       └── cursor-attractor-and-gravity/
    │           ├── utils/
    │           │   ├── calculate-position.ts
    │           │   └── svg-path-to-vertices.ts
    │           ├── cursor-attractor-and-gravity.svelte
    │           ├── gravity-context.svelte.ts
    │           ├── index.ts
    │           ├── matter-body.svelte
    │           ├── poly-decomp.d.ts
    │           └── types.ts
    └── hooks/
        └── use-mouse-position.svelte.ts`,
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
	originalDocsUrl:
		"https://www.fancycomponents.dev/docs/components/physics/cursor-attractor-and-gravity",
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { Gravity, MatterBody } from "#lib/components/fancy/cursor-attractor-and-gravity/index.js";
</script>

<div class="relative h-96 overflow-hidden">
	<Gravity
		attractorPoint={{ x: "50%", y: "50%" }}
		attractorStrength={0.0006}
		cursorStrength={-0.005}
		cursorFieldRadius={200}
	>
		<MatterBody x="50%" y="50%">
			<div class="rounded-full bg-blue-600 px-5 py-3 text-white">Hello world!</div>
		</MatterBody>
		<MatterBody x="10%" y="10%">
			<div class="rounded-full bg-pink-300 px-5 py-3">Fancy!</div>
		</MatterBody>
	</Gravity>
</div>`,
			lang: "svelte",
		},
	},
	examples,
	seo,
	props: [
		{
			name: "Gravity",
			props: [
				{
					name: "children",
					type: "Snippet",
					description: "MatterBody components rendered inside the physics world.",
				},
				{
					name: "debug",
					type: "boolean",
					default: "false",
					description: "Shows the Matter.js body and boundary outlines.",
				},
				{
					name: "attractorPoint",
					type: "{ x: number | string; y: number | string }",
					default: "{ x: 0.5, y: 0.5 }",
					description: "Point toward which all non-static bodies are pulled.",
				},
				{
					name: "attractorStrength",
					type: "number",
					default: "0.001",
					description: "Strength of the force applied toward the attractor point.",
				},
				{
					name: "cursorStrength",
					type: "number",
					default: "0.0005",
					description: "Cursor force; use a negative value to repel bodies.",
				},
				{
					name: "cursorFieldRadius",
					type: "number",
					default: "100",
					description: "Radius in pixels within which the cursor affects bodies.",
				},
				{
					name: "resetOnResize",
					type: "boolean",
					default: "true",
					description: "Rebuilds the physics world after the viewport is resized.",
				},
				{
					name: "addTopWall",
					type: "boolean",
					default: "true",
					description: "Adds a collision boundary along the top edge.",
				},
				{
					name: "autoStart",
					type: "boolean",
					default: "true",
					description: "Starts the physics runner when the component mounts.",
				},
				{
					name: "class",
					type: "ClassValue",
					default: "undefined",
					description: "Classes merged onto the physics container.",
				},
			],
		},
		{
			name: "MatterBody",
			props: [
				{
					name: "children",
					type: "Snippet",
					description: "Visible HTML or SVG content represented by the physics body.",
				},
				{
					name: "matterBodyOptions",
					type: "IBodyDefinition",
					description:
						"Matter.js friction, restitution, density, and other body options.",
				},
				{
					name: "isDraggable",
					type: "boolean",
					default: "true",
					description: "Allows the body to be repositioned with pointer dragging.",
				},
				{
					name: "bodyType",
					type: '"rectangle" | "circle" | "svg"',
					default: '"rectangle"',
					description: "Collision shape generated for the rendered element.",
				},
				{
					name: "sampleLength",
					type: "number",
					default: "15",
					description: "Sampling distance used when converting SVG paths to vertices.",
				},
				{
					name: "x",
					type: "number | string",
					default: "0",
					description:
						"Initial horizontal position as a ratio, percentage, or pixel value.",
				},
				{
					name: "y",
					type: "number | string",
					default: "0",
					description:
						"Initial vertical position as a ratio, percentage, or pixel value.",
				},
				{
					name: "angle",
					type: "number",
					default: "0",
					description: "Initial rotation in degrees.",
				},
				{
					name: "class",
					type: "ClassValue",
					default: "undefined",
					description: "Classes merged onto the moving body wrapper.",
				},
			],
		},
	],
};

import TiltCardRaw from "#lib/components/spell/tilt-card/tilt-card.svelte?raw";
import IndexTsRaw from "#lib/components/spell/tilt-card/index.ts?raw";
import { seo_config } from "#lib/config/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import type { SEO } from "#lib/types/seo.js";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import ScaleExample from "./examples/scale-example.svelte";
import ScaleExampleRaw from "./examples/scale-example.svelte?raw";
import TiltLimitExample from "./examples/tilt-limit-example.svelte";
import TiltLimitExampleRaw from "./examples/tilt-limit-example.svelte?raw";
import PerspectiveExample from "./examples/perspective-example.svelte";
import PerspectiveExampleRaw from "./examples/perspective-example.svelte?raw";

export const meta: ComponentMeta = {
	id: "tilt-card",
	title: "Tilt Card",
	description:
		"A cursor-reactive card wrapper with configurable tilt depth, hover scale, perspective, and optional spotlight.",
	category: "spell",
};

const seo: SEO = {
	title: "3D Tilt Card for Svelte 5",
	description:
		"Create a cursor-reactive 3D hover card in Svelte 5 with adjustable tilt, scale, perspective, and an optional spotlight.",
	images: [
		{
			url: `${seo_config.url}/og/tilt-card.png`,
			width: 1200,
			height: 630,
			alt: "Silver card tilted in perspective with a soft spotlight",
		},
	],
	keywords: [
		"Svelte Spell UI",
		"Tilt Card",
		"Svelte Hover Card",
		"3D Card Effect",
		"Svelte Interaction",
	],
};

const installBlock: InstallComponentDocs = {
	installCode: [
		{
			filename: "tilt-card.svelte",
			filecode: TiltCardRaw,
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
        └── spell/
            └── tilt-card/
                ├── tilt-card.svelte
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
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { TiltCard } from "#lib/components/spell/tilt-card/index.js";
</script>

<TiltCard>
	<div class="rounded-xl border p-8">Hover me</div>
</TiltCard>`,
			lang: "svelte",
		},
	},
	installBlock,
	seo,
	props: [
		{
			props: [
				{
					name: "tiltLimit",
					type: "number",
					default: "15",
					description: "Sets the maximum rotation angle in degrees on both axes.",
				},
				{
					name: "scale",
					type: "number",
					default: "1.05",
					description: "Controls how much the card scales up while hovered.",
				},
				{
					name: "perspective",
					type: "number",
					default: "1200",
					description: "Sets the CSS perspective distance used for the 3D depth effect.",
				},
				{
					name: "effect",
					type: '"gravitate" | "evade"',
					default: '"evade"',
					description:
						"Determines whether the card tilts away from the cursor or follows it.",
				},
				{
					name: "spotlight",
					type: "boolean",
					default: "true",
					description:
						"Toggles the radial highlight overlay that tracks the pointer position.",
				},
				{
					name: "class",
					type: "ClassValue",
					default: "undefined",
					description: "Custom classes applied to the root tilt wrapper.",
				},
				{
					name: "style",
					type: "string",
					default: "undefined",
					description: "Inline styles appended to the root wrapper.",
				},
			],
		},
	],
};

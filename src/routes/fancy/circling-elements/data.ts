import CirclingElementsSvelteRaw from "#lib/components/fancy/circling-elements/circling-elements.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/circling-elements/index.ts?raw";

import type { Example } from "#lib/types/examples.js";
import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import EasingAndDirection from "./examples/easing-and-direction.svelte";
import EasingAndDirectionRaw from "./examples/easing-and-direction.svelte?raw";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "circling-elements",
	title: "Circling Elements",
	description: "A component that animates elements around a circular path.",
	category: "fancy",
	badge: "new",
};

const seo: SEO = {
	title: "Circling Elements Component for Svelte",
	description:
		"Arrange images or other elements around a circular path with configurable speed, easing, direction, and hover behavior.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: [
		"Circling Elements",
		"Svelte Fancy Components",
		"Svelte 5",
		"Circular Animation",
		"Motion SV",
	],
};

const examples: Example[] = [
	{
		name: "Easing and Direction",
		description: "Reverse the orbit and use a custom cubic-bezier easing curve.",
		preview: EasingAndDirection,
		code: {
			filename: "easing-and-direction.svelte",
			filecode: EasingAndDirectionRaw,
			lang: "svelte",
		},
		previewClass: "p-0",
	},
];

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv"],
	installCode: [
		{
			filename: "circling-elements.svelte",
			filecode: CirclingElementsSvelteRaw,
			lang: "svelte",
			isExpand: true,
		},
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
	],
	folderStructure: `src/
└── lib/
    └── components/
        └── fancy/
            └── circling-elements/
                ├── circling-elements.svelte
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
	originalDocsUrl: "https://www.fancycomponents.dev/docs/components/blocks/circling-elements",
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { CirclingElements } from "#lib/components/fancy/circling-elements/index.js";
</script>

<CirclingElements items={[first, second]} radius={120} duration={10} pauseOnHover />

{#snippet first()}<span>One</span>{/snippet}
{#snippet second()}<span>Two</span>{/snippet}`,
			lang: "svelte",
		},
	},
	examples,
	seo,
	props: [
		{
			props: [
				{
					name: "items",
					type: "Snippet[]",
					required: true,
					description: "Elements distributed evenly around the circular path.",
				},
				{
					name: "radius",
					type: "number",
					default: "100",
					description: "Distance in pixels from the center to each element.",
				},
				{
					name: "duration",
					type: "number",
					default: "10",
					description: "Time in seconds for one complete orbit.",
				},
				{
					name: "easing",
					type: "string",
					default: '"linear"',
					description: "CSS timing function used by the orbit animation.",
				},
				{
					name: "direction",
					type: '"normal" | "reverse"',
					default: '"normal"',
					description: "Direction in which the elements orbit.",
				},
				{
					name: "pauseOnHover",
					type: "boolean",
					default: "false",
					description: "Pauses every orbiting element while the component is hovered.",
				},
				{
					name: "class",
					type: "ClassValue",
					default: "undefined",
					description: "Classes merged onto the component wrapper.",
				},
			],
		},
	],
};

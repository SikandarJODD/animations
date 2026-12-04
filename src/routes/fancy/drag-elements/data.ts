import DragElementsSvelteRaw from "#lib/components/fancy/drag-elements/drag-elements.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/drag-elements/index.ts?raw";

import type { Example } from "#lib/types/examples.js";
import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import DragMomentum from "./examples/drag-momentum.svelte";
import DragMomentumRaw from "./examples/drag-momentum.svelte?raw";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "drag-elements",
	title: "Drag Elements",
	description: "Drag any HTML element — image, div, video — around freely in a container.",
	category: "fancy",
	badge: "new",
};

const seo: SEO = {
	title: "Drag Elements Component for Svelte",
	description:
		"Make images, cards, videos, and other HTML elements freely draggable within a container in Svelte.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: [
		"Drag Elements",
		"Draggable Elements",
		"Svelte Fancy Components",
		"Svelte 5",
		"Motion SV",
	],
};

const examples: Example[] = [
	{
		name: "Drag Momentum",
		description:
			"Let dragged labels keep moving after release and bounce within the container.",
		preview: DragMomentum,
		code: {
			filename: "drag-momentum.svelte",
			filecode: DragMomentumRaw,
			lang: "svelte",
		},
		previewClass: "p-0",
	},
];

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed"],
	installCode: [
		{
			filename: "drag-elements.svelte",
			filecode: DragElementsSvelteRaw,
			lang: "svelte",
			isExpand: true,
		},
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
	],
	folderStructure: `src/
└── lib/
    └── components/
        └── fancy/
            └── drag-elements/
                ├── drag-elements.svelte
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
	originalDocsUrl: "https://www.fancycomponents.dev/docs/components/blocks/drag-elements",
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { DragElements } from "#lib/components/fancy/drag-elements/index.js";

	const labels = ["Move me", "Drag me", "Throw me"];
</script>

<div class="h-96 overflow-hidden">
	<DragElements items={labels} dragMomentum>
		{#snippet children(label)}
			<div class="w-max rounded-full bg-pink-300 px-5 py-3 text-black shadow-lg">
				{label}
			</div>
		{/snippet}
	</DragElements>
</div>`,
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
					type: "T[]",
					required: true,
					description: "Data items used to create the draggable elements.",
				},
				{
					name: "children",
					type: "Snippet<[T, number]>",
					required: true,
					description: "Snippet that renders each item and receives its index.",
				},
				{
					name: "dragElastic",
					type: "DragElastic",
					default: "0.5",
					description: "Elastic movement allowed beyond the drag constraints.",
				},
				{
					name: "dragConstraints",
					type: "DragConstraints",
					description: "Custom drag bounds; defaults to the component container.",
				},
				{
					name: "dragMomentum",
					type: "boolean",
					default: "true",
					description: "Keeps the element moving after it is released.",
				},
				{
					name: "dragTransition",
					type: "DragTransition",
					default: "{ bounceStiffness: 200, bounceDamping: 300 }",
					description: "Physics options for momentum and boundary bounce.",
				},
				{
					name: "dragPropagation",
					type: "boolean",
					default: "true",
					description:
						"Allows drag gestures to propagate through nested draggable elements.",
				},
				{
					name: "selectedOnTop",
					type: "boolean",
					default: "true",
					description: "Moves the active element above its siblings while dragging.",
				},
				{
					name: "class",
					type: "ClassValue",
					default: "undefined",
					description: "Classes merged onto the drag constraint container.",
				},
			],
		},
	],
};

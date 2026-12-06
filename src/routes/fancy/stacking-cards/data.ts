import IndexTsRaw from "#lib/components/fancy/stacking-cards/index.ts?raw";
import StackingCardItemSvelteRaw from "#lib/components/fancy/stacking-cards/stacking-card-item.svelte?raw";
import StackingCardsSvelteRaw from "#lib/components/fancy/stacking-cards/stacking-cards.svelte?raw";

import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "stacking-cards",
	title: "Stacking Cards",
	description:
		"A component used in websites to display layered cards that stack on top of one another, often with interactive animations.",
	category: "fancy",
};

const seo: SEO = {
	title: "Stacking Cards",
	description:
		"Build layered, scroll-driven card layouts that stack and scale smoothly in Svelte.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: ["Stacking Cards", "Svelte", "Scroll Animation", "Motion SV", "Fancy Components"],
};

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv"],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true },
		{
			filename: "stacking-card-item.svelte",
			filecode: StackingCardItemSvelteRaw,
			lang: "svelte",
		},
		{ filename: "stacking-cards.svelte", filecode: StackingCardsSvelteRaw, lang: "svelte" },
	],
	folderStructure:
		"src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- stacking-cards/\n                |-- index.ts\n                |-- stacking-card-item.svelte\n                `-- stacking-cards.svelte",
};

export const data: ComponentDoc = {
	...meta,
	preview: Preview,
	previewClass: "p-0",
	previewCode: {
		filename: "preview.svelte",
		filecode: PreviewCodeRaw,
		lang: "svelte",
		hideLines: true,
	},
	installBlock,
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { StackingCardItem, StackingCards } from "#lib/components/fancy/stacking-cards/index.js";
</script>

<StackingCards totalCards={2}>
	<StackingCardItem index={0}><article>First card</article></StackingCardItem>
	<StackingCardItem index={1}><article>Second card</article></StackingCardItem>
</StackingCards>`,
			lang: "svelte",
		},
	},
	examples: [],
	seo,
	props: [
		{
			name: "StackingCards",
			props: [
				{
					name: "children",
					type: "Snippet",
					description: "StackingCardItem components rendered inside the scroll target.",
				},
				{
					name: "totalCards",
					type: "number",
					required: true,
					description: "Number of card items in the stack.",
				},
				{
					name: "scrollOptions",
					type: "Omit<UseScrollOptions, 'target'>",
					description: "Motion scroll options, including an optional custom container.",
				},
				{
					name: "scaleMultiplier",
					type: "number",
					default: "0.03",
					description: "Amount each earlier card scales down in the stack.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Classes merged onto the stacking container.",
				},
			],
		},
		{
			name: "StackingCardItem",
			props: [
				{
					name: "children",
					type: "Snippet",
					description: "Content rendered inside the animated card.",
				},
				{
					name: "index",
					type: "number",
					required: true,
					description: "Zero-based position of this card in the stack.",
				},
				{
					name: "topPosition",
					type: "string",
					description: "Custom sticky top position for the card.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Classes merged onto the sticky card wrapper.",
				},
			],
		},
	],
};

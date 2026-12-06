import IndexTsRaw from "#lib/components/fancy/number-ticker/index.ts?raw";
import NumberTickerSvelteRaw from "#lib/components/fancy/number-ticker/number-ticker.svelte?raw";

import type { Example } from "#lib/types/examples.js";
import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import ControllingAnimation from "./examples/controlling-animation.svelte";
import ControllingAnimationRaw from "./examples/controlling-animation.svelte?raw";
import MetricCardRaw from "./examples/metric-card.svelte?raw";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "number-ticker",
	title: "Number Ticker",
	description: "A component that animates a number from one value to another.",
	category: "fancy",
};

const seo: SEO = {
	title: "Number Ticker",
	description:
		"Animate numeric values between a start and target with configurable timing and imperative controls in Svelte.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: ["Number Ticker", "Svelte", "Animated Counter", "Motion SV", "Fancy Components"],
};

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed"],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true },
		{ filename: "number-ticker.svelte", filecode: NumberTickerSvelteRaw, lang: "svelte" },
	],
	folderStructure:
		"src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- number-ticker/\n                |-- index.ts\n                `-- number-ticker.svelte",
};

const examples: Example[] = [
	{
		name: "Controlling Animation",
		description: "Start each ticker when its metric card enters the viewport.",
		preview: ControllingAnimation,
		previewClass: "p-0",
		code: [
			{
				filename: "controlling-animation.svelte",
				filecode: ControllingAnimationRaw,
				lang: "svelte",
			},
			{ filename: "metric-card.svelte", filecode: MetricCardRaw, lang: "svelte" },
		],
	},
];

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
	import { NumberTicker } from "#lib/components/fancy/number-ticker/index.js";
</script>

<NumberTicker from={0} target={100} />`,
			lang: "svelte",
		},
	},
	examples,
	seo,
	props: [
		{
			props: [
				{
					name: "from",
					type: "number",
					default: "0",
					description: "Value the ticker starts from.",
				},
				{
					name: "target",
					type: "number",
					default: "100",
					description: "Value the ticker animates toward.",
				},
				{
					name: "transition",
					type: "ValueAnimationTransition<number>",
					description: "Motion transition for the numeric value.",
				},
				{
					name: "autoStart",
					type: "boolean",
					default: "true",
					description: "Starts the animation automatically when mounted.",
				},
				{
					name: "onStart",
					type: "() => void",
					description: "Called when an animation starts.",
				},
				{
					name: "onComplete",
					type: "() => void",
					description: "Called when an animation completes.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Classes merged onto the ticker span.",
				},
			],
		},
	],
};

import DiaTextRevealCssRaw from "#lib/components/magic/dia-text-reveal-css/dia-text-reveal-css.svelte?raw";
import IndexTs from "#lib/components/magic/dia-text-reveal-css/index.ts?raw";
import type { ComponentDoc } from "#lib/types/structure.js";
import { data, sharedProps } from "./data";
import CustomGradient from "./examples/css/custom-gradient.svelte";
import CustomGradientRaw from "./examples/css/custom-gradient.svelte?raw";
import DurationAndDelay from "./examples/css/duration-and-delay.svelte";
import DurationAndDelayRaw from "./examples/css/duration-and-delay.svelte?raw";
import Preview from "./examples/css/preview.svelte";
import PreviewCode from "./examples/css/preview.svelte?raw";
import RotatingPhrases from "./examples/css/rotating-phrases.svelte";
import RotatingPhrasesRaw from "./examples/css/rotating-phrases.svelte?raw";

export const cssData: ComponentDoc = {
	id: "dia-text-reveal-css",
	title: "Dia Text Reveal CSS",
	description: "A gradient sweep animated with CSS keyframes.",
	seo: data.seo,
	preview: Preview,
	previewCode: {
		filename: "preview.svelte",
		filecode: PreviewCode,
		lang: "svelte",
		hideLines: true,
		highlight: [2, 6],
	},
	installBlock: {
		packages: ["motion-sv"],
		installCode: [
			{
				filename: "dia-text-reveal-css.svelte",
				filecode: DiaTextRevealCssRaw,
				lang: "svelte",
				isExpand: true,
			},
			{
				filename: "index.ts",
				filecode: IndexTs,
				lang: "typescript",
			},
		],
		folderStructure: `src/
└── lib/
    └── components/
        └── magic/
            └── dia-text-reveal-css/
                ├── dia-text-reveal-css.svelte
                └── index.ts`,
	},
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { DiaTextRevealCss } from "#lib/components/magic/dia-text-reveal-css/index.js";
</script>

<DiaTextRevealCss
	text="Joy of Code"
	class="text-4xl font-semibold sm:text-6xl"
/>`,
			lang: "svelte",
		},
	},
	examples: [
		{
			name: "Custom Gradient",
			preview: CustomGradient,
			code: {
				filename: "custom-gradient.svelte",
				filecode: CustomGradientRaw,
				lang: "svelte",
			},
		},
		{
			name: "Rotating Phrases",
			preview: RotatingPhrases,
			code: {
				filename: "rotating-phrases.svelte",
				filecode: RotatingPhrasesRaw,
				lang: "svelte",
			},
		},
		{
			name: "Duration and Delay",
			preview: DurationAndDelay,
			description: "Adjust the sweep duration and delay before starting.",
			code: {
				filename: "duration-and-delay.svelte",
				filecode: DurationAndDelayRaw,
				lang: "svelte",
			},
		},
	],
	props: [
		{
			name: "Dia Text Reveal CSS",
			desc: "The sweep uses CSS keyframes. Motion SV handles viewport and reduced-motion detection.",
			props: [
				...sharedProps.map((prop) =>
					prop.name === "textColor"
						? { ...prop, default: '"var(--foreground, CanvasText)"' }
						: prop
				),
				{
					name: "class",
					type: "ClassValue",
					description: "Additional CSS classes for the animated span.",
				},
				{
					name: "style",
					type: "string",
					description: "Inline styles for the animated span.",
				},
			],
		},
	],
};

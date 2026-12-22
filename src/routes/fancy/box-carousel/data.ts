import BoxCarouselSvelteRaw from "#lib/components/fancy/box-carousel/box-carousel.svelte?raw";
import IndexTsRaw from "#lib/components/fancy/box-carousel/index.ts?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { Example } from "#lib/types/examples.ts";
import type { SEO } from "#lib/types/seo.ts";
import AutoPlay from "./examples/auto-play.svelte";
import AutoPlayRaw from "./examples/auto-play.svelte?raw";
import MixedMedia from "./examples/mixed-media.svelte";
import MixedMediaRaw from "./examples/mixed-media.svelte?raw";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "box-carousel",
	title: "Box Carousel",
	description:
		"A 3D carousel component that displays items in a rotating box/cube layout with drag support and smooth animations.",
	category: "fancy",
};

const seo: SEO = {
	title: "3D Box Carousel for Svelte",
	description:
		"A responsive Svelte 3D box carousel for images and videos with drag controls, autoplay, keyboard navigation, and smooth cube animations.",
	keywords: [
		"Svelte",
		"Svelte 5",
		"3D Carousel",
		"Box Carousel",
		"Cube Carousel",
		"Motion SV",
		"Fancy Components",
	],
};

const examples: Example[] = [
	{
		name: "Auto Play",
		description: "Rotate through the carousel automatically on a timed interval.",
		preview: AutoPlay,
		code: {
			filename: "auto-play.svelte",
			filecode: AutoPlayRaw,
			lang: "svelte",
		},
		previewClass: "p-0",
	},
	{
		name: "Mixed Media Support",
		description:
			"Display images and autoplaying videos together in the same rotating carousel.",
		preview: MixedMedia,
		code: {
			filename: "mixed-media.svelte",
			filecode: MixedMediaRaw,
			lang: "svelte",
		},
		previewClass: "p-0",
	},
];

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed"],
	installCode: [
		{
			filename: "box-carousel.svelte",
			filecode: BoxCarouselSvelteRaw,
			lang: "svelte",
			isExpand: true,
		},
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
	],
	folderStructure:
		"src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- box-carousel/\n                |-- box-carousel.svelte\n                `-- index.ts",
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
	originalDocsUrl: "https://www.fancycomponents.dev/docs/components/carousel/box-carousel",
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import { BoxCarousel, type CarouselItem } from "#lib/components/fancy/box-carousel/index.js";

	const items: CarouselItem[] = [
		{ id: "one", type: "image", src: "/images/one.jpg", alt: "First slide" },
		{ id: "two", type: "image", src: "/images/two.jpg", alt: "Second slide" },
	];
</script>

<BoxCarousel {items} width={480} height={320} enableDrag />`,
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
					type: "CarouselItem[]",
					required: true,
					description: "Images or videos displayed by the carousel.",
				},
				{
					name: "width",
					type: "number",
					required: true,
					description: "Width of the carousel in pixels.",
				},
				{
					name: "height",
					type: "number",
					required: true,
					description: "Height of the carousel in pixels.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Classes merged onto the carousel container.",
				},
				{
					name: "debug",
					type: "boolean",
					default: "false",
					description: "Shows translucent, labelled faces instead of media.",
				},
				{
					name: "perspective",
					type: "number",
					default: "600",
					description: "Perspective depth in pixels.",
				},
				{
					name: "direction",
					type: '"top" | "bottom" | "left" | "right"',
					default: '"left"',
					description: "Direction in which the carousel rotates to the next item.",
				},
				{
					name: "transition",
					type: "ValueAnimationTransition<number>",
					description: "Motion transition used for programmatic carousel rotations.",
				},
				{
					name: "snapTransition",
					type: "ValueAnimationTransition<number>",
					description: "Motion transition used to settle the carousel after dragging.",
				},
				{
					name: "dragSpring",
					type: "SpringConfig",
					description: "Spring settings applied while dragging the carousel.",
				},
				{
					name: "autoPlay",
					type: "boolean",
					default: "false",
					description: "Advances through the carousel automatically.",
				},
				{
					name: "autoPlayInterval",
					type: "number",
					default: "3000",
					description: "Time in milliseconds between automatic rotations.",
				},
				{
					name: "onIndexChange",
					type: "(index: number) => void",
					description: "Called after the active item index changes.",
				},
				{
					name: "enableDrag",
					type: "boolean",
					default: "true",
					description: "Enables pointer and touch dragging.",
				},
				{
					name: "dragSensitivity",
					type: "number",
					default: "0.5",
					description: "Multiplier applied to pointer movement while dragging.",
				},
				{
					name: "onkeydown",
					type: "(event: KeyboardEvent) => void",
					description: "Keyboard event handler forwarded from the carousel container.",
				},
				{
					name: "onmousedown",
					type: "(event: MouseEvent) => void",
					description: "Mouse-down handler called alongside the drag interaction.",
				},
				{
					name: "ontouchstart",
					type: "(event: TouchEvent) => void",
					description: "Touch-start handler called alongside the drag interaction.",
				},
			],
		},
	],
};

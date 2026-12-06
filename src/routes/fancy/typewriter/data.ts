import IndexTsRaw from "#lib/components/fancy/typewriter/index.ts?raw";
import TypewriterSvelteRaw from "#lib/components/fancy/typewriter/typewriter.svelte?raw";

import type { SEO } from "#lib/types/seo.js";
import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.js";
import Preview from "./examples/preview.svelte";
import PreviewCodeRaw from "./examples/preview.svelte?raw";
import { FANCY_OG_IMAGES, FANCY_TITLE_TEMPLATE } from "../seo";

export const meta: ComponentMeta = {
	id: "typewriter",
	title: "Typewriter",
	description: "A component that types out a text, one letter at a time.",
	category: "fancy",
};

const seo: SEO = {
	title: "Typewriter",
	description:
		"Type and delete one or more strings letter by letter with configurable timing and cursor styling in Svelte.",
	titleTemplate: FANCY_TITLE_TEMPLATE,
	images: FANCY_OG_IMAGES,
	keywords: ["Typewriter", "Svelte", "Typing Animation", "Motion SV", "Fancy Components"],
};

const installBlock: InstallComponentDocs = {
	packages: ["motion-sv", "runed"],
	installCode: [
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript", isExpand: true },
		{ filename: "typewriter.svelte", filecode: TypewriterSvelteRaw, lang: "svelte" },
	],
	folderStructure:
		"src/\n`-- lib/\n    `-- components/\n        `-- fancy/\n            `-- typewriter/\n                |-- index.ts\n                `-- typewriter.svelte",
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
	import { Typewriter } from "#lib/components/fancy/typewriter/index.js";
</script>

<Typewriter text={["Build", "Create", "Ship"]} />`,
			lang: "svelte",
		},
	},
	examples: [],
	seo,
	props: [
		{
			props: [
				{
					name: "text",
					type: "string | string[]",
					required: true,
					description: "Text or sequence of text strings to type.",
				},
				{
					name: "as",
					type: "keyof SvelteHTMLElements",
					default: '"div"',
					description: "HTML element used for the wrapper.",
				},
				{
					name: "speed",
					type: "number",
					default: "50",
					description: "Delay between typed characters in milliseconds.",
				},
				{
					name: "initialDelay",
					type: "number",
					default: "0",
					description: "Delay before typing begins in milliseconds.",
				},
				{
					name: "waitTime",
					type: "number",
					default: "2000",
					description: "Pause before deleting the current text in milliseconds.",
				},
				{
					name: "deleteSpeed",
					type: "number",
					default: "30",
					description: "Delay between deleted characters in milliseconds.",
				},
				{
					name: "loop",
					type: "boolean",
					default: "true",
					description: "Repeats the text sequence.",
				},
				{
					name: "class",
					type: "ClassValue",
					description: "Classes merged onto the typewriter wrapper.",
				},
				{
					name: "showCursor",
					type: "boolean",
					default: "true",
					description: "Shows the animated cursor.",
				},
				{
					name: "hideCursorOnType",
					type: "boolean",
					default: "false",
					description: "Hides the cursor while text is being typed or deleted.",
				},
				{
					name: "cursorChar",
					type: "string | Snippet",
					default: '"|"',
					description: "Character or snippet rendered as the cursor.",
				},
				{
					name: "cursorAnimationVariants",
					type: "Variants",
					description: "Motion variants used to animate the cursor.",
				},
				{
					name: "cursorClassName",
					type: "ClassValue",
					default: '"ml-1"',
					description: "Classes applied directly to the cursor element.",
				},
			],
		},
	],
};

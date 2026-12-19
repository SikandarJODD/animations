import type { ComponentGuideSection } from "#lib/types/structure.js";

export const originalDocsUrl =
	"https://www.fancycomponents.dev/docs/components/blocks/marquee-along-svg-path";

export const guide: ComponentGuideSection[] = [
	{
		title: "Add your labels and path",
		paragraphs: [
			"Put the text you want to move in `items`. To use your own SVG, take `path` from the `d` attribute on its `<path>` and `viewBox` from its `<svg>`.",
		],
		code: {
			filename: "example.svelte",
			lang: "svelte",
			hideLines: true,
			highlight: [[4, 6]],
			filecode: `<script lang="ts">
	import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

	const items = ["Svelte", "Motion", "SVG"];
	const path = "M20 70 Q160 10 300 70";
	const viewBox = "0 0 320 100";
</script>`,
		},
	},
	{
		title: "Render the labels",
		paragraphs: [
			"Paste this below the script. The `children` snippet renders a `<span>` for each label. Set `repeat={1}` to show each label once.",
		],
		code: {
			filename: "example.svelte",
			lang: "svelte",
			hideLines: true,
			highlight: [[2, 4]],
			filecode: `<MarqueeAlongSvgPath {items} {path} {viewBox} height={120} repeat={1} showPath>
	{#snippet children(item)}
		<span>{item}</span>
	{/snippet}
</MarqueeAlongSvgPath>`,
		},
	},
	{
		title: "Hide the line",
		paragraphs: [
			"You should see the labels move along the curve. Remove `showPath` to hide the line. Add `draggable` to let people drag the labels.",
		],
	},
];

<script lang="ts">
	import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

	const path = "M40 70 A120 42 0 1 1 280 70 A120 42 0 1 1 40 70 Z";
	const labels = ["Design", "Code", "Motion"];
</script>

<MarqueeAlongSvgPath
	items={labels}
	{path}
	viewBox="0 0 320 140"
	height={160}
	repeat={1}
	showPath
	class="w-full"
>
	{#snippet children(label)}
		<span class="bg-foreground text-background rounded-full px-3 py-1 text-xs">{label}</span>
	{/snippet}
</MarqueeAlongSvgPath>

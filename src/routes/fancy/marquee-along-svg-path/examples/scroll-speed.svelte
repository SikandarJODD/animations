<script lang="ts">
	import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

	const path = "M24 98 C100 20 220 160 336 74";
	const colors = ["bg-indigo-500", "bg-fuchsia-500", "bg-amber-500"];
</script>

<MarqueeAlongSvgPath
	items={colors}
	{path}
	viewBox="0 0 360 160"
	height={160}
	repeat={2}
	showPath
	useScrollVelocity
	scrollAwareDirection
	class="w-full"
>
	{#snippet children(color)}
		<span class={["block size-5 rounded-full", color]} aria-hidden="true"></span>
	{/snippet}
</MarqueeAlongSvgPath>

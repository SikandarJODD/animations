<script lang="ts">
	import { VariableFontCursorProximity } from "#lib/components/fancy/variable-font-cursor-proximity/index.js";

	const texts = ["Overstimulated", "Underutilized", "Familiar", "Extraordinary"];
	let containerRef = $state<HTMLDivElement | null>(null);
</script>

<div
	bind:this={containerRef}
	class="relative flex h-dvh w-dvw cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[#ff5941] font-sans"
>
	<div class="flex h-full w-full flex-col items-center justify-center gap-4 text-white">
		{#each texts as text}
			<VariableFontCursorProximity
				class="text-4xl leading-none md:text-6xl lg:text-7xl"
				fromFontVariationSettings="'wght' 400, 'slnt' 0"
				toFontVariationSettings="'wght' 900, 'slnt' -10"
				radius={200}
				{containerRef}
			>
				{text}
			</VariableFontCursorProximity>
		{/each}
	</div>
</div>

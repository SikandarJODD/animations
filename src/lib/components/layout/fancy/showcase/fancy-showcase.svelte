<script lang="ts">
	import { fancyUIComponents } from "#lib/components/docs/registry/fancy_ui.js";
	import FancyShowcaseCard from "./fancy-showcase-card.svelte";
	import { fancyShowcasePreviews } from "./fancy-showcase-previews.js";

	const components = new Map(
		fancyUIComponents
			.filter((item) => item.category === "Components")
			.map((item) => [item.id, item])
	);
</script>

<section id="showcase" aria-label="Fancy component showcase" class="@container mt-2 scroll-mt-4">
	<div class="grid auto-rows-10 grid-cols-1 gap-x-4 @min-[62rem]:grid-cols-2">
		{#each Object.entries(fancyShowcasePreviews) as [id, preview] (id)}
			{@const item = components.get(id)}
			{#if item}
				<FancyShowcaseCard {item} {...preview} />
			{/if}
		{/each}
	</div>
</section>

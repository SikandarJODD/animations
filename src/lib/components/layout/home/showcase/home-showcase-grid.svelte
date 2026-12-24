<script lang="ts">
	import HomeShowcaseCard from "./home-showcase-card.svelte";
	import type { ShowcaseBand } from "./home-showcase-layout.js";

	let { bands }: { bands: ShowcaseBand[] } = $props();
</script>

<div class="showcase-grid">
	{#each bands as band (band.areas)}
		<div
			class="showcase-band"
			style:--columns={band.columns}
			style:--rows={band.rows}
			style:--areas={band.areas}
		>
			{#each band.items as item (item.href)}
				<div
					class="showcase-item"
					style:--area={item.id}
					style:--mobile-height={`${item.height}rem`}
				>
					<HomeShowcaseCard {item} />
				</div>
			{/each}
		</div>
	{/each}
</div>

<style>
	.showcase-grid,
	.showcase-band {
		display: grid;
		gap: 0.75rem;
	}

	.showcase-item {
		min-width: 0;
		height: var(--mobile-height);
	}

	@container showcase (min-width: 48rem) {
		.showcase-grid,
		.showcase-band {
			gap: 1rem;
		}

		.showcase-band {
			grid-template-columns: var(--columns);
			grid-template-rows: var(--rows);
			grid-template-areas: var(--areas);
		}

		.showcase-item {
			grid-area: var(--area);
			height: auto;
			min-height: 0;
		}
	}
</style>

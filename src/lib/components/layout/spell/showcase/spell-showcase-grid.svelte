<script lang="ts">
	import * as Frame from "#lib/components/ui/frame/index.js";
	import type { SpellShowcaseItem } from "./showcase-data.js";
	import SpellShowcaseCard from "./spell-showcase-card.svelte";

	let { rows }: { rows: SpellShowcaseItem[][][] } = $props();
</script>

<Frame.Panel class="grid gap-4 border-none p-0.5 shadow-none before:shadow-none!">
	{#each rows as row (row[0][0].id)}
		<div
			class={[
				"grid grid-cols-1 gap-4",
				row.length > 1 && "@min-[44rem]:grid-cols-2",
				row.length === 3 && "@min-[68rem]:grid-cols-3",
			]}
		>
			{#each row as column, index (column[0].id)}
				{@const wraps = row.length === 3 && index === 2}
				<div
					class={[
						"grid min-w-0 grid-cols-1 gap-4",
						wraps && "@min-[44rem]:col-span-full @min-[68rem]:col-span-1",
						wraps &&
							column.length === 2 &&
							"@min-[44rem]:grid-cols-2 @min-[68rem]:grid-cols-1",
					]}
				>
					{#each column as item (item.id)}
						<SpellShowcaseCard {item} />
					{/each}
				</div>
			{/each}
		</div>
	{/each}
</Frame.Panel>

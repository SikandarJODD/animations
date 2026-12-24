<script lang="ts">
	import * as Frame from "#lib/components/ui/frame/index.js";
	import * as Tabs from "#lib/components/ui/tabs/index.js";
	import { getSpellShowcaseRows, spellShowcaseTabs } from "./showcase-data.js";
	import SpellShowcaseGrid from "./spell-showcase-grid.svelte";

	let activeTab = $state("All");
</script>

<section id="showcase" aria-label="Spell component showcase" class="@container scroll-mt-16 px-1">
	<Frame.Root class="dark:bg-background min-h-[calc(100vh-3.8rem)] border bg-white p-1.5">
		<Tabs.Root bind:value={activeTab} class="gap-1">
			<Tabs.List
				aria-label="Component categories"
				class="w-full flex-wrap justify-start gap-1 bg-transparent p-0 pl-0.5 group-data-horizontal/tabs:h-auto"
			>
				{#each spellShowcaseTabs as tab (tab)}
					<Tabs.Trigger
						value={tab}
						class="dark:data-active:bg-secondary hover:bg-secondary dark:border-secondary dark:data-active:border-secondary! h-8 max-w-full flex-none cursor-pointer rounded-full border border-neutral-200 px-3 text-[13px]! whitespace-normal data-active:bg-neutral-200/60"
					>
						{tab}
					</Tabs.Trigger>
				{/each}
			</Tabs.List>

			{#each spellShowcaseTabs as tab (tab)}
				<Tabs.Content value={tab} class="rounded-xl">
					{#if activeTab === tab}
						<SpellShowcaseGrid rows={getSpellShowcaseRows(tab)} />
					{/if}
				</Tabs.Content>
			{/each}
		</Tabs.Root>
	</Frame.Root>
</section>

<script lang="ts">
	import * as Tabs from "#lib/components/ui/tabs/index.js";
	import HomeShowcaseGrid from "./home-showcase-grid.svelte";
	import { homeShowcaseTabs } from "./home-showcase-data.js";
	import { homeShowcaseLayouts } from "./home-showcase-layout.js";

	let activeTab = $state<string>("All");
</script>

<section
	id="showcase"
	aria-labelledby="showcase-heading"
	class="@container/showcase mx-auto max-w-[94rem] scroll-mt-20 px-4 pt-6 pb-16 sm:px-6 sm:pb-24 lg:px-8"
>
	<h2 id="showcase-heading" class="text-3xl font-semibold tracking-tight sm:text-4xl">
		UI Showcase
	</h2>

	<Tabs.Root bind:value={activeTab} class="mt-3 gap-1.5">
		<Tabs.List
			aria-label="Showcase categories"
			class="max-w-full flex-wrap justify-start gap-1 bg-transparent p-0 group-data-horizontal/tabs:h-auto"
		>
			{#each homeShowcaseTabs as tab (tab)}
				<Tabs.Trigger
					value={tab}
					class="hover:bg-muted data-active:bg-muted dark:data-active:bg-muted min-h-9 flex-none rounded-full px-3 sm:min-h-8"
				>
					{tab}
				</Tabs.Trigger>
			{/each}
		</Tabs.List>

		{#each homeShowcaseTabs as tab (tab)}
			<Tabs.Content value={tab} class="focus-visible:ring-ring min-w-0 focus-visible:ring-2">
				{#if activeTab === tab}
					<HomeShowcaseGrid bands={homeShowcaseLayouts[tab]} />
				{/if}
			</Tabs.Content>
		{/each}
	</Tabs.Root>
</section>

<script lang="ts">
	import { magicUISidebarGroups } from "#lib/components/docs/registry/magic-ui.js";
	import * as Frame from "#lib/components/ui/frame/index.js";
	import * as Tabs from "#lib/components/ui/tabs/index.js";
	import MagicShowcaseCard from "./magic-showcase-card.svelte";
</script>

<section id="showcase" class="px-1" aria-label="magic component showcase">
	<Frame.Root class="dark:bg-background border bg-white p-1.5">
		<Tabs.Root value="Components" class="gap-1">
			<Tabs.List
				aria-label="component categories"
				class="w-full flex-wrap justify-start gap-1 bg-transparent p-0 group-data-horizontal/tabs:h-auto"
			>
				{#each magicUISidebarGroups as { title, items } (title)}
					<Tabs.Trigger
						value={title}
						class="dark:data-active:bg-secondary hover:bg-secondary h-8 flex-none cursor-pointer rounded-full border-none px-3 text-[13px]! capitalize data-active:bg-neutral-200/60"
					>
						{title}
						<!-- <span
							class="bg-muted-foreground/10 sizs-5! rounded px-1 text-xs tabular-nums"
						>
							{items.length}
						</span> -->
					</Tabs.Trigger>
				{/each}
			</Tabs.List>

			{#each magicUISidebarGroups as { title, items } (title)}
				<Tabs.Content value={title}>
					<Frame.Panel
						class="grid gap-2 border-none p-px shadow-none outline-none before:shadow-none! sm:grid-cols-2 lg:grid-cols-3"
					>
						{#each items as item (item.id)}
							<MagicShowcaseCard {item} />
						{/each}
					</Frame.Panel>
				</Tabs.Content>
			{/each}
		</Tabs.Root>
	</Frame.Root>
</section>

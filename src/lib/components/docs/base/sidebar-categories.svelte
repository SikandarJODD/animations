<script lang="ts" module>
	import { fancyUIComponents } from "#lib/components/docs/registry/fancy_ui.js";
	import { magicUIComponents } from "#lib/components/docs/registry/magic-ui.js";
	import { spellUIComponents } from "#lib/components/docs/registry/spell_ui.js";
	import CategoryIcon from "#lib/components/icons/category-icon.svelte";

	const categories = [
		{
			name: "Svelte Magic UI",
			href: "/magic",
			count: magicUIComponents.length,
			event: "sidebar:magic-ui",
		},
		{
			name: "Svelte Spell UI",
			href: "/spell",
			count: spellUIComponents.filter((item) => item.category !== "Getting Started").length,
			event: "sidebar:spell-ui",
		},
		{
			name: "Svelte Fancy Components",
			href: "/fancy",
			count: fancyUIComponents.filter((item) => item.category !== "Getting Started").length,
			event: "sidebar:fancy-components",
		},
	];
</script>

<script lang="ts">
	import * as Sidebar from "#lib/components/ui/sidebar/index.js";
</script>

<Sidebar.Group class="hidden md:flex">
	<Sidebar.GroupLabel class="justify-between">
		Categories
		<CategoryIcon />
	</Sidebar.GroupLabel>
	<Sidebar.GroupContent>
		<Sidebar.Menu>
			{#each categories as category (category.href)}
				<Sidebar.MenuItem>
					<Sidebar.MenuButton class="h-auto min-h-8 py-1.5 text-[13px]">
						{#snippet child({ props })}
							<a href={category.href} data-s-event={category.event} {...props}>
								<span class="min-w-0 flex-1 whitespace-normal">{category.name}</span
								>
								<span
									class="text-muted-foreground shrink-0 p-0.5 font-mono text-xs tabular-nums"
								>
									{category.count}
								</span>
							</a>
						{/snippet}
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
			{/each}
		</Sidebar.Menu>
	</Sidebar.GroupContent>
</Sidebar.Group>

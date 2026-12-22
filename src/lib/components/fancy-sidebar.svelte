<script lang="ts">
	import { page } from "$app/state";
	import { fancyUISidebarGroups } from "#lib/components/docs/registry/fancy_ui.js";
	import Badge from "#lib/components/ui/badge/badge.svelte";
	import { ScrollArea, ScrollFadeEffect } from "#lib/components/ui/scroll-area/index.js";
	import * as Sidebar from "#lib/components/ui/sidebar/index.js";
	import type { ComponentProps } from "svelte";
	import BhideSvelteCard from "./main/bhide-svelte-card.svelte";
	import SidebarCategories from "./docs/base/sidebar-categories.svelte";
	import SidebarResourceLinks from "./docs/base/sidebar-resource-links.svelte";

	let { ref = $bindable(null), ...restProps }: ComponentProps<typeof Sidebar.Root> = $props();
</script>

<Sidebar.Root {...restProps} bind:ref class="pt-14">
	<Sidebar.Content class="scroll-fade scroll-fade-effect-y pb-6 [--bottom-mask-height:96px]">
		<SidebarCategories />
		{#each fancyUISidebarGroups as group (group.title)}
			{#if group.items.length}
				<Sidebar.Group>
					<Sidebar.GroupLabel>{group.title}</Sidebar.GroupLabel>
					<Sidebar.GroupContent>
						<Sidebar.Menu>
							{#each group.items as item (item.href)}
								<Sidebar.MenuItem>
									<Sidebar.MenuButton
										isActive={page.url.pathname === item.href}
										class="h-auto min-h-8 items-start py-1.5 text-[13px]"
									>
										{#snippet child({ props })}
											<a href={item.href} {...props}>
												<span class="min-w-0 flex-1 whitespace-normal"
													>{item.name}</span
												>
												{#if item.badge}
													<Badge
														variant="secondary"
														class={[
															item.badge === "New" &&
																"bg-green-500/20 text-[10px] text-green-600 dark:bg-green-500/15 dark:text-green-400",
															item.badge === "Beta" &&
																"border-yellow-500/30 bg-yellow-500/20 text-[10px] text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400",
															item.badge === "Updated" &&
																"border-cyan-500/30 bg-cyan-500/20 text-[10px] text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400",
															"mt-0.5 ml-auto px-1.5 py-0 text-[10px]",
														]}
													>
														{item.badge}
													</Badge>
												{/if}
											</a>
										{/snippet}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
							{/each}
						</Sidebar.Menu>
					</Sidebar.GroupContent>
				</Sidebar.Group>
			{/if}
		{/each}
	</Sidebar.Content>
	<Sidebar.Footer>
		<SidebarResourceLinks skillsHref="/fancy/skills" />
		<BhideSvelteCard />
	</Sidebar.Footer>
</Sidebar.Root>

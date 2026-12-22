<script lang="ts" module>
	import {
		magicUISidebarGroups,
		type BadgeType,
	} from "#lib/components/docs/registry/magic-ui.js";

	type NavItem = {
		title: string;
		url: string;
		badge?: BadgeType;
	};

	// Build navigation from registry
	const data = {
		navMain: [
			{
				title: "Getting Started",
				url: "#",
				items: [
					{
						title: "Overview",
						url: "/magic",
					},
					{
						title: "Introduction",
						url: "/magic/docs",
					},
					{
						title: "Installation",
						url: "/magic/docs/installation",
					},
				] as NavItem[],
			},
			...magicUISidebarGroups.map((group) => ({
				title: group.title,
				url: "#",
				items: group.items.map((item) => ({
					title: item.name,
					url: item.href,
					badge: item.badge,
				})) as NavItem[],
			})),
		],
	};
</script>

<script lang="ts">
	import * as Sidebar from "#lib/components/ui/sidebar/index.js";
	import { ScrollArea } from "#lib/components/ui/scroll-area/index.js";
	import Badge from "#lib/components/ui/badge/badge.svelte";
	import { page } from "$app/state";
	import type { ComponentProps } from "svelte";
	import { watch } from "runed";
	import BhideSvelteCard from "./main/bhide-svelte-card.svelte";
	import SidebarCategories from "./docs/base/sidebar-categories.svelte";
	import SidebarResourceLinks from "./docs/base/sidebar-resource-links.svelte";

	let { ref = $bindable(null), ...restProps }: ComponentProps<typeof Sidebar.Root> = $props();
	let contentRef = $state<HTMLElement | null>(null);
	let pathname = $derived(page.url.pathname);

	watch(
		() => pathname,
		() => {
			let activeItem = contentRef?.querySelector<HTMLElement>(
				'[data-sidebar="menu-button"][data-active="true"]'
			);

			activeItem?.scrollIntoView({
				block: "nearest",
				inline: "nearest",
				behavior: "smooth",
			});
		}
	);
</script>

<Sidebar.Root class="bg-background pt-14" {...restProps} bind:ref>
	<Sidebar.Content bind:ref={contentRef} class="scroll-fade">
		<SidebarCategories />
		<!-- We create a Sidebar.Group for each parent. -->
		{#each data.navMain as group (group.title)}
			<Sidebar.Group>
				<Sidebar.GroupLabel>{group.title}</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						{#each group.items as item (item.url)}
							<Sidebar.MenuItem>
								<Sidebar.MenuButton
									isActive={page.url.pathname === item.url}
									class="h-auto min-h-8 scroll-mt-10 scroll-mb-40 py-1.5 text-[13px]"
								>
									{#snippet child({ props })}
										<a href={item.url} {...props}>
											<span class="min-w-0 flex-1 whitespace-normal!"
												>{item.title}</span
											>
											{#if item.badge}
												<Badge
													variant="secondary"
													class={[
														item.badge === "New" &&
															" border-green-500/30 bg-green-500/20  text-[10px] text-green-600 dark:bg-green-500/15 dark:text-green-400",
														item.badge === "Beta" &&
															" border-yellow-500/30 bg-yellow-500/20 text-[10px] text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400",
														item.badge === "Updated" &&
															"border-cyan-500/30 bg-cyan-500/20  text-[10px] text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400",
														"ml-auto shrink-0 px-1.5 py-0 text-[10px]",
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
		{/each}
	</Sidebar.Content>
	<Sidebar.Footer>
		<SidebarResourceLinks skillsHref="/magic/docs/skills" />
		<BhideSvelteCard />
	</Sidebar.Footer>
	<!-- <Sidebar.Rail /> -->
</Sidebar.Root>

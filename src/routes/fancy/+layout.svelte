<script lang="ts">
	import { page } from "$app/state";
	import MobileToc from "#lib/components/docs/base/toc/mobile-toc.svelte";
	import DocsAside from "#lib/components/layout/docs-aside.svelte";
	import DocsNavigation from "#lib/components/docs/navigation/docs-navigation.svelte";
	import { getPrevNext } from "#lib/components/docs/registry/fancy_ui.js";
	import FancySidebar from "#lib/components/fancy-sidebar.svelte";
	import * as Sidebar from "#lib/components/ui/sidebar/index.js";
	import { UseToc } from "#lib/hooks/use-toc.svelte.js";

	let { children } = $props();

	let toc = new UseToc();

	let isOverviewPage = $derived(page.url.pathname === "/fancy");

	let componentId = $derived.by(() => {
		if (page.url.pathname === "/fancy") {
			return "overview";
		}

		const path = page.url.pathname;
		const parts = path.split("/");
		return parts[parts.length - 1] || "";
	});

	let navigation = $derived.by(() => {
		let { prev, next } = getPrevNext(componentId);
		return {
			previous: prev ? { title: prev.name, href: prev.href, desc: prev.desc } : null,
			next: next ? { title: next.name, href: next.href, desc: next.desc } : null,
		};
	});
</script>

<Sidebar.Provider>
	<FancySidebar />
	<Sidebar.Inset class="min-w-0 overflow-clip">
		{#if isOverviewPage}
			{@render children()}
		{:else}
			<div
				class="mx-auto grid w-full max-w-7xl grid-cols-1 gap-y-8 px-4 py-8 max-[1250px]:has-[[data-mobile-toc]]:pt-0 min-[1250px]:grid-cols-[minmax(0,1fr)_14rem] min-[1250px]:gap-x-6 min-[1250px]:gap-y-0 min-[1440px]:grid-cols-[minmax(0,1fr)_16rem] min-[1440px]:gap-x-8 sm:px-6 lg:pr-4 lg:pl-8 xl:py-10 min-[90rem]:pr-8"
			>
				<div class="w-full max-w-5xl min-w-0 justify-self-center 2xl:max-w-6xl">
					<MobileToc toc={toc.current} article={toc.ref} />
					<main bind:this={toc.ref}>
						{@render children()}
						<DocsNavigation previous={navigation.previous} next={navigation.next} />
					</main>
				</div>

				<DocsAside headings={toc.current} />
			</div>
		{/if}
	</Sidebar.Inset>
</Sidebar.Provider>

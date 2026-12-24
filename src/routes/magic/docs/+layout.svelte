<script lang="ts">
	import { page } from "$app/state";
	import MobileToc from "#lib/components/docs/base/toc/mobile-toc.svelte";
	import DocsAside from "#lib/components/layout/docs-aside.svelte";
	import { UseToc } from "#lib/hooks/use-toc.svelte.js";

	let { children } = $props();

	let toc = new UseToc();

	let isComponentDocsPage = $derived(page.url.pathname.startsWith("/magic/docs/components/"));
</script>

{#if isComponentDocsPage}
	{@render children()}
{:else}
	<div
		class="mx-auto grid w-full max-w-7xl grid-cols-1 gap-y-8 px-4 py-6 max-[1250px]:has-[[data-mobile-toc]]:pt-0 min-[1250px]:grid-cols-[minmax(0,1fr)_14rem] min-[1250px]:gap-x-6 min-[1250px]:gap-y-0 min-[1440px]:grid-cols-[minmax(0,1fr)_16rem] min-[1440px]:gap-x-8 sm:px-6 lg:pr-4 lg:pl-8 min-[90rem]:pr-8"
	>
		<div class="w-full max-w-5xl min-w-0 justify-self-center 2xl:max-w-6xl">
			<MobileToc toc={toc.current} article={toc.ref} />
			<main bind:this={toc.ref}>
				{@render children()}
			</main>
		</div>

		<DocsAside headings={toc.current} />
	</div>
{/if}

<script lang="ts">
	// import SupportWork from "#lib/components/docs/base/support-work.svelte";
	import Toc from "#lib/components/docs/base/toc/toc.svelte";
	import ContributeCard from "#lib/components/layout/contribute-card.svelte";
	import GithubStar from "#lib/components/layout/github-star.svelte";
	import CoreloadSponsorFrame from "#lib/components/main/coreload/coreload-sponsor-frame.svelte";
	import type { Heading } from "#lib/hooks/use-toc.svelte.js";

	let { headings }: { headings: Heading[] } = $props();
</script>

<aside
	aria-label="Page contents and contribution links"
	class="flex w-full max-w-5xl min-w-0 flex-col justify-self-center min-[1250px]:top-24 min-[1250px]:self-start min-[1250px]:[@media(min-height:48rem)]:sticky min-[1250px]:[@media(min-height:48rem)]:h-[calc(100dvh-8rem)]"
>
	{#if headings.length}
		<nav aria-label="On this page" class="hidden min-h-0 flex-col min-[1250px]:flex">
			<h2 class="mb-1 shrink-0 text-sm font-medium">On this page</h2>
			<div class="min-h-0 overflow-y-auto pr-2">
				<Toc toc={headings} />
			</div>
		</nav>
	{/if}
	<ContributeCard />
	<div class="mt-auto flex w-full max-w-64 shrink-0 flex-col gap-2 pt-3">
		<div class="hidden min-[1250px]:block">
			<CoreloadSponsorFrame />
		</div>
		<GithubStar />
		<!-- <SupportWork /> -->
	</div>
</aside>

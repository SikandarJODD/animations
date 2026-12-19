<script lang="ts">
	import Toc from "#lib/components/docs/base/toc/toc.svelte";
	import GitHubIcon from "#lib/components/icons/github.svelte";
	import ContributeCard from "#lib/components/layout/contribute-card.svelte";
	import GithubStar from "#lib/components/layout/github-star.svelte";
	import CoreloadSponsorFrame from "#lib/components/main/coreload/coreload-sponsor-frame.svelte";
	import { Button } from "#lib/components/ui/button/index.js";
	import { github_repo } from "#lib/config/repo.js";
	import type { Heading } from "#lib/hooks/use-toc.svelte.js";

	let { headings }: { headings: Heading[] } = $props();
</script>

<aside
	aria-label="Page contents and contribution links"
	class="flex w-full max-w-5xl min-w-0 flex-col justify-self-center max-[1250px]:gap-3 min-[1250px]:top-24 min-[1250px]:self-start min-[1250px]:[@media(min-height:48rem)]:sticky min-[1250px]:[@media(min-height:48rem)]:h-[calc(100dvh-8rem)]"
>
	{#if headings.length}
		<nav aria-label="On this page" class="hidden min-h-0 flex-col min-[1250px]:flex">
			<h2 class="mb-1 shrink-0 text-sm font-medium">On this page</h2>
			<div class="min-h-0 overflow-y-auto pr-2">
				<Toc toc={headings} />
			</div>
		</nav>
	{/if}
	<div class="border-border bg-card rounded-3xl border p-3 min-[1250px]:contents">
		<ContributeCard />
		<Button
			href={github_repo.url}
			target="_blank"
			rel="noreferrer"
			variant="secondary"
			class="mt-2 h-10 w-full gap-2 rounded-full px-4 min-[1250px]:hidden"
		>
			<GitHubIcon aria-hidden="true" />
			Star on GitHub
		</Button>
	</div>
	<div
		class="flex w-full shrink-0 flex-col gap-2 min-[1250px]:mt-auto min-[1250px]:max-w-64 min-[1250px]:pt-3"
	>
		<CoreloadSponsorFrame />
		<GithubStar />
	</div>
</aside>

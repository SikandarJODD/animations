<script lang="ts">
	import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";
	import RotateCcw from "@lucide/svelte/icons/rotate-ccw";
	import { Button } from "#lib/components/ui/button/index.js";
	import * as Frame from "#lib/components/ui/frame/index.js";
	import { cn } from "#lib/utils.js";
	import ShowcaseCardBadge from "../../showcase/showcase-card-badge.svelte";
	import type { HomeShowcaseItem } from "./home-showcase-data.js";

	let { item }: { item: HomeShowcaseItem } = $props();

	let preview = $state<ReturnType<HomeShowcaseItem["loadPreview"]>>();
	let revision = $state(0);

	function loadNearViewport(element: HTMLElement) {
		if (typeof IntersectionObserver === "undefined") {
			preview = item.loadPreview();
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					observer.disconnect();
					preview = item.loadPreview();
				}
			},
			{ rootMargin: "160px 0px" }
		);

		observer.observe(element);
		return () => observer.disconnect();
	}
</script>

<article class="h-full">
	<Frame.Root class="h-full">
		<Frame.Panel class="@container/preview isolate flex min-h-0 flex-1 overflow-hidden p-0">
			<ShowcaseCardBadge badge={item.badge} />
			<div
				{@attach loadNearViewport}
				class={cn(
					"relative flex min-w-0 flex-1 items-center justify-center overflow-hidden p-4 text-center [&>*]:max-w-full",
					item.previewClass
				)}
			>
				{#if preview}
					{#await preview}
						<span class="text-muted-foreground text-xs">Loading preview…</span>
					{:then { default: Preview }}
						{#key revision}
							<Preview />
						{/key}
					{:catch}
						<span class="text-muted-foreground text-sm">Preview unavailable</span>
					{/await}
				{/if}
			</div>
		</Frame.Panel>
		<Frame.Footer class="flex shrink-0 items-center gap-1 p-0">
			<a
				href={item.href}
				class="focus-visible:ring-ring flex min-w-0 flex-1 items-center justify-between gap-3 rounded-lg px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-inset"
			>
				<span class="grid min-w-0 gap-0.5">
					<span class="text-sm leading-tight font-medium">{item.name}</span>
					<span class="text-muted-foreground text-xs">{item.collection}</span>
				</span>
				<ArrowUpRight class="text-muted-foreground size-4 shrink-0" aria-hidden="true" />
			</a>
			{#if preview && item.category === "Text Animations"}
				{#await preview then}
					<Button
						variant="ghost"
						size="icon"
						class="text-muted-foreground mr-1 shrink-0 rounded-lg hover:bg-transparent dark:hover:bg-transparent"
						onclick={() => revision++}
						aria-label={`Replay ${item.name} preview`}
					>
						<RotateCcw class="size-4" aria-hidden="true" />
					</Button>
				{/await}
			{/if}
		</Frame.Footer>
	</Frame.Root>
</article>

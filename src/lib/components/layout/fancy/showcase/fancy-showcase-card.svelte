<script lang="ts">
	import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";
	import RotateCcw from "@lucide/svelte/icons/rotate-ccw";
	import type { FancyComponent } from "#lib/components/docs/registry/fancy_ui.js";
	import { Button } from "#lib/components/ui/button/index.js";
	import * as Frame from "#lib/components/ui/frame/index.js";
	import { cn } from "#lib/utils.js";
	import ShowcaseCardBadge from "../../showcase/showcase-card-badge.svelte";
	import type { FancyShowcasePreview } from "./fancy-showcase-previews.js";

	let {
		item,
		preview: Preview,
		class: className,
		previewClass,
		badge,
	}: FancyShowcasePreview & {
		item: FancyComponent;
	} = $props();

	let revision = $state(0);
</script>

<article class={cn("row-span-11 mb-4 min-w-0", className)}>
	<Frame.Root class="h-full gap-0.5">
		<Frame.Panel class="@container/preview isolate min-h-0 min-w-0 flex-1 overflow-hidden p-0">
			<ShowcaseCardBadge {badge} />
			<div
				class={cn(
					"relative grid size-full place-items-center overflow-hidden [&>div:only-child]:size-full [&>div:only-child]:min-w-0",
					previewClass
				)}
			>
				{#key revision}
					<Preview />
				{/key}
			</div>
		</Frame.Panel>
		<Frame.Footer class="flex shrink-0 items-center gap-1 p-0">
			<a
				href={item.href}
				class="text-muted-foreground hover:text-foreground focus-visible:ring-ring flex min-h-9 min-w-0 flex-1 items-center justify-between gap-2 rounded-lg px-2 py-1 text-sm leading-snug font-medium outline-none focus-visible:ring-2 focus-visible:ring-inset"
			>
				<span>{item.name}</span>
				<ArrowUpRight class="size-4 shrink-0" />
			</a>
			<Button
				variant="ghost"
				size="icon"
				class="text-muted-foreground rounded-lg shadow-none"
				onclick={() => revision++}
				aria-label={`Restart ${item.name} preview`}
				title="Restart preview"
			>
				<RotateCcw class="size-4" />
			</Button>
		</Frame.Footer>
	</Frame.Root>
</article>

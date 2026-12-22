<script lang="ts">
	import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";
	import RotateCcw from "@lucide/svelte/icons/rotate-ccw";
	import { Button } from "#lib/components/ui/button/index.js";
	import * as Frame from "#lib/components/ui/frame/index.js";
	import { cn } from "#lib/utils.js";
	import type { SpellShowcaseItem } from "./showcase-data.js";

	let { item }: { item: SpellShowcaseItem } = $props();
	let Preview = $derived(item.preview);
	let revision = $state(0);
</script>

<article class={cn("flex min-h-80 min-w-0 flex-col", item.class)}>
	<Frame.Root class="flex-1 gap-0.5">
		<Frame.Panel class="@container/preview isolate flex min-h-0 flex-1 overflow-hidden p-0">
			<div
				class={cn(
					"relative flex min-w-0 flex-1 items-center justify-center overflow-hidden px-[clamp(1rem,5cqw,1.5rem)] py-4",
					item.previewClass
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
				class="text-muted-foreground hover:text-foreground focus-visible:ring-ring flex min-h-9 min-w-0 flex-1 items-center justify-between gap-2 rounded-lg px-2 py-1 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-inset"
			>
				<span>{item.name}</span>
				<ArrowUpRight class="size-4 shrink-0" aria-hidden="true" />
			</a>
			{#if item.category === "Text Animations"}
				<Button
					variant="ghost"
					size="icon"
					class="text-muted-foreground rounded-lg"
					onclick={() => revision++}
					aria-label={`Replay ${item.name}`}
					title="Replay animation"
				>
					<RotateCcw class="size-4" aria-hidden="true" />
				</Button>
			{/if}
		</Frame.Footer>
	</Frame.Root>
</article>

<script lang="ts">
	import RotateCcw from "@lucide/svelte/icons/rotate-ccw";
	import type { MagicComponent } from "#lib/components/docs/registry/magic-ui.js";
	import { Button } from "#lib/components/ui/button/index.js";
	import * as Frame from "#lib/components/ui/frame/index.js";
	import { cn } from "#lib/utils.js";
	import type { Component, Snippet } from "svelte";
	import type { ClassValue } from "svelte/elements";
	import type { ShowcaseBadge } from "../../showcase/showcase-badge.js";
	import ShowcaseCardBadge from "../../showcase/showcase-card-badge.svelte";

	let {
		item,
		preview: Preview,
		children,
		class: className,
		badge,
	}: {
		item: MagicComponent;
		preview?: Component;
		children?: Snippet;
		class?: ClassValue;
		badge?: ShowcaseBadge;
	} = $props();

	let revision = $state(0);
</script>

<article class={cn("flex min-w-0 flex-col", (Preview || children) && "h-72", className)}>
	<Frame.Root class="min-h-0 flex-auto gap-0.5">
		{#if Preview || children || item.desc}
			<Frame.Panel class="flex min-h-0 flex-auto flex-col overflow-hidden p-0">
				<ShowcaseCardBadge {badge} />
				{#if Preview || children}
					<div
						class="@container/preview relative flex min-h-0 min-w-0 flex-auto items-center justify-center overflow-hidden lowercase [&>*]:max-w-full [&>div]:max-h-full [&>div]:min-h-0"
					>
						{#key revision}
							{#if Preview}
								<Preview />
							{:else}
								{@render children?.()}
							{/if}
						{/key}
					</div>
				{:else}
					<p class="text-muted-foreground px-3 py-2 text-sm">{item.desc}</p>
				{/if}
			</Frame.Panel>
		{/if}
		<Frame.Footer class="mt-auto flex shrink-0 items-center gap-1 p-0">
			<a
				href={item.href}
				class="group hover:bg-muted text-muted-foreground flex min-h-9 min-w-0 flex-1 items-center justify-between gap-2 px-2 py-1 text-sm font-medium capitalize"
			>
				<span
					class="group-hover:text-primary min-w-0 wrap-anywhere transition-all duration-150"
					>{item.name}</span
				>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="group-hover:text-primary shrink-0 transition-all duration-200"
					width="1em"
					height="1em"
					viewBox="0 0 24 24"
					><!-- Icon from andrsrxn/icons by Andrés Raxón - https://github.com/andrsrxn/icons/blob/main/LICENSE --><path
						fill="none"
						stroke="currentColor"
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="1.5"
						d="M7.21 5.78h7c1.9 0 2.84 0 3.42.58s.59 1.53.59 3.41v7.02M5.78 18.22L16.85 7.15"
					/></svg
				>
			</a>
			{#if Preview || children}
				<Button
					variant="ghost"
					size="icon"
					class="text-muted-foreground shrink-0 rounded-lg shadow-none"
					onclick={() => revision++}
					aria-label={`Restart ${item.name} preview`}
					title="Restart preview"
				>
					<RotateCcw class="size-4" aria-hidden="true" />
				</Button>
			{/if}
		</Frame.Footer>
	</Frame.Root>
</article>

<script lang="ts">
	import type { MagicComponent } from "#lib/components/docs/registry/magic-ui.js";
	import * as Frame from "#lib/components/ui/frame/index.js";
	import { cn } from "#lib/utils.js";
	import type { Component, Snippet } from "svelte";
	import type { ClassValue } from "svelte/elements";

	let {
		item,
		preview: Preview,
		children,
		class: className,
	}: { item: MagicComponent; preview?: Component; children?: Snippet; class?: ClassValue } = $props();
</script>

<article class={cn("min-w-0", (Preview || children) && "h-72", className)}>
	<Frame.Root class="h-full gap-0.5">
		{#if Preview || children || item.desc}
			<Frame.Panel class="flex min-h-0 flex-1 flex-col overflow-hidden p-0">
				{#if Preview || children}
					<div
						class="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden lowercase [&>div]:max-h-full [&>div]:min-h-0"
					>
						{#if Preview}
							<Preview />
						{:else}
							{@render children?.()}
						{/if}
					</div>
				{:else}
					<p class="text-muted-foreground px-3 py-2 text-sm">{item.desc}</p>
				{/if}
			</Frame.Panel>
		{/if}
		<Frame.Footer class="mt-auto p-0">
			<a
				href={item.href}
				class="hover:bg-muted text-muted-foreground block px-2 pt-1.5 pb-1 text-sm font-medium capitalize"
			>
				{item.name}
			</a>
		</Frame.Footer>
	</Frame.Root>
</article>

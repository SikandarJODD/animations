<script lang="ts">
	import type { MagicComponent } from "#lib/components/docs/registry/magic-ui.js";

	let { item }: { item: MagicComponent } = $props();
</script>

<a
	href={item.href}
	class="block rounded-lg border bg-muted/40 p-4 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
>
	<h3 class="text-sm font-medium lowercase">{item.name}</h3>
	{#if item.desc}
		<p class="mt-1 text-sm text-muted-foreground">{item.desc}</p>
	{/if}
</a>

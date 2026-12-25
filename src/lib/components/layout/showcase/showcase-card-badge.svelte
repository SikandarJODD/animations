<script lang="ts">
	import { Badge } from "#lib/components/spell/badge/index.js";
	import type { ShowcaseBadge } from "./showcase-badge.js";

	let { badge }: { badge?: ShowcaseBadge } = $props();
</script>

{#if badge}
	<Badge
		variant="emerald"
		class="pointer-events-none absolute top-2 right-2 z-10 rounded-full border-0 px-2 text-xs capitalize"
	>
		{badge}
	</Badge>
{/if}

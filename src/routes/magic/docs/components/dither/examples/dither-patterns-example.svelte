<script>
	import { DITHER_PATTERNS } from "#lib/components/magic/dither/dither-patterns.ts";
	import { Dither } from "#lib/components/magic/dither/index.ts";
</script>

<div class="grid w-full grid-cols-2 gap-3">
	{#each DITHER_PATTERNS as pattern}
		<div
			class="bg-background relative flex aspect-4/3 items-end overflow-hidden rounded-lg border p-2 select-none"
		>
			<Dither {pattern} />
			<code
				class="bg-background/80 text-foreground relative rounded-md border px-1.5 py-0.5 font-mono text-xs backdrop-blur"
			>
				{pattern}
			</code>
		</div>
	{/each}
</div>

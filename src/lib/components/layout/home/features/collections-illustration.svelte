<script lang="ts">
	import Play from "@lucide/svelte/icons/play";

	const collections = [
		"Svelte Magic UI",
		"Svelte Spell UI",
		"Svelte Fancy Components",
		"Other Animations",
	];
</script>

<div class="relative w-full min-w-0 perspective-dramatic" aria-hidden="true">
	<div
		class="-rotate-4 rotate-x-5 rotate-z-6 mask-radial-[100%_100%] mask-radial-from-75% mask-radial-at-top-left pt-1 pl-6"
	>
		<div
			class="bg-background/75 ring-border rounded-tl-2xl px-2 pt-4 shadow-lg ring-1 shadow-black/10"
		>
			<div class="text-muted-foreground mb-3 flex items-center gap-2.5 px-3 font-medium">
				Collections
				<Play class="size-2.5 translate-y-0.5 rotate-90 fill-current opacity-50" />
			</div>

			<ul
				class="bg-popover text-popover-foreground ring-border flex flex-col gap-5 rounded-tl-xl p-5 shadow ring-1"
			>
				{#each collections as collection (collection)}
					<li class="last:border-border last:border-t last:pt-3">{collection}</li>
				{/each}
			</ul>
		</div>
	</div>
</div>

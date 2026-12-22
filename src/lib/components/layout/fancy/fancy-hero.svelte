<script lang="ts">
	import ArrowDown from "@lucide/svelte/icons/arrow-down";
	import { Button } from "#lib/components/ui/button/index.js";
	import { FaviconLink } from "#lib/components/ui/favicon-link/index.js";
</script>

<section
	aria-labelledby="overview"
	class="font-docs dark:border-muted relative flex items-center px-3 pt-12 pb-8 sm:px-6 md:min-h-60 md:rounded-2xl md:border md:px-10 md:py-10"
>
	<p
		class="text-muted-foreground absolute top-3 right-3 flex items-center gap-1.5 text-xs sm:right-6 md:right-4"
	>
		<span>Port by</span>
		<FaviconLink href="https://bhide.dev" class="m-0 hover:underline" imageClass="rounded-full">
			Bhide Svelte
		</FaviconLink>
	</p>
	<div class="w-full min-w-0">
		<h1 id="overview" class="font-allo text-3xl font-semibold text-balance sm:text-[2.775rem]">
			Svelte Fancy Components
		</h1>
		<p
			id="description"
			class="text-ink mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-4xl dark:text-emerald-500"
		>
			Playful text, media, and motion for Svelte 5
		</p>
		<div class="text-muted-foreground mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm sm:text-base">
			<p class="flex flex-wrap items-center gap-x-1.5 gap-y-1">
				<span>Based on</span>
				<FaviconLink href="https://www.fancycomponents.dev/" class="m-0 hover:underline">
					Fancy Components
				</FaviconLink>
				<span class="inline-flex items-center gap-1.5">
					by
					<FaviconLink href="https://www.danielpetho.com/" class="m-0 hover:underline">
						Daniel Petho
					</FaviconLink>
				</span>
			</p>
		</div>
		<div class="mt-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
			<div class="flex flex-wrap items-center gap-2">
				<Button href="#showcase" variant="secondary" class="rounded-full px-3">
					View Components
					<ArrowDown data-icon="inline-end" />
				</Button>
				<Button
					href="https://github.com/sponsors/SikandarJODD"
					target="_blank"
					rel="noopener noreferrer"
					variant="ghost"
					class="text-muted-foreground rounded-full"
				>
					Support my Work
				</Button>
			</div>
		</div>
	</div>
	<p class="text-muted-foreground absolute right-3 bottom-2 text-xs">Free &amp; Open-Source</p>
</section>

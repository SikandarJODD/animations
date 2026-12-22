<script lang="ts">
	import ArrowDown from "@lucide/svelte/icons/arrow-down";
	import { Button } from "#lib/components/ui/button/index.js";
	import { FaviconLink } from "#lib/components/ui/favicon-link/index.js";
</script>

<section
	aria-labelledby="overview"
	class="font-docs dark:border-muted dark:bg-background @container relative flex min-h-[250px] items-center px-5 pt-9 pb-8 md:m-1 md:rounded-[calc(1rem-2px)] md:border md:px-10 md:py-5"
>
	<p class="text-muted-foreground absolute top-2 right-2.5 flex items-center gap-1.5 text-xs">
		<span>Port by</span>
		<FaviconLink href="https://bhide.dev" class="m-0 hover:underline" imageClass="rounded-full">
			Bhide Svelte
		</FaviconLink>
	</p>
	<div class="min-w-0">
		<h1
			id="overview"
			class="font-allo text-[clamp(2.125rem,calc(1.5rem+3cqw),2.6665rem)] leading-tight font-semibold"
		>
			Svelte Spell UI
		</h1>
		<p
			class="text-ink mt-1 text-[clamp(1.25rem,5.75cqw,2.625rem)] leading-tight font-semibold tracking-tight whitespace-nowrap dark:text-emerald-500"
		>
			Animated UI for Svelte 5
		</p>
		<p class="text-muted-foreground mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm">
			<span>Based on</span>
			<FaviconLink href="https://spell.sh" class="m-0 hover:underline">Spell UI</FaviconLink>
			<span>by</span>
			<FaviconLink href="https://tomm.page/" class="m-0 hover:underline">Tom</FaviconLink>
		</p>

		<div class="mt-3 flex flex-wrap items-center gap-2">
			<Button href="#showcase" class="rounded-full px-3">
				View components
				<ArrowDown class="size-4" aria-hidden="true" />
			</Button>
			<Button
				href="https://github.com/sponsors/SikandarJODD"
				target="_blank"
				rel="noopener noreferrer"
				variant="secondary"
				class="border-secondary rounded-full px-3"
			>
				Support my work
			</Button>
		</div>
	</div>
	<p class="text-muted-foreground absolute right-2.5 bottom-2 text-xs">Free &amp; open source</p>
</section>

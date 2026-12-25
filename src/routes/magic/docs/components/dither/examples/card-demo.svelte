<script lang="ts">
	import { Dither } from "#lib/components/magic/dither/index.ts";
	import { cn } from "cn";

	const cards = [
		{
			pattern: "glow",
			title: "Live previews",
			body: "Every branch gets a URL the moment you push.",
			class: "md:col-span-2",
		},
		{
			pattern: "clouds",
			title: "Edge cache",
			body: "Static assets served from 300 cities.",
			class: "",
		},
		{
			pattern: "waves",
			title: "Instant rollbacks",
			body: "Go back to any deploy in one click.",
			class: "md:col-span-3",
		},
	] as const;
</script>

<div class="grid w-full max-w-3xl gap-4 py-4 md:grid-cols-3 lg:py-8">
	{#each cards as card}
		<div
			class={cn(
				"bg-card relative flex h-44 flex-col justify-end overflow-hidden rounded-xl border p-5 select-none md:h-56 md:p-6",
				card.class
			)}
		>
			<Dither
				pattern={card.pattern}
				colors="var(--muted-foreground)"
				intensity={0.6}
				interactive
			/>
			<!-- Fades the dots out behind the text so it stays readable.  -->
			<div
				class="from-card absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t to-transparent"
			></div>
			<h3 class="relative text-lg font-semibold tracking-tight">
				{card.title}
			</h3>
			<p class="text-muted-foreground relative text-sm">{card.body}</p>
		</div>
	{/each}
</div>

<script lang="ts">
	import { Dither } from "#lib/components/magic/dither/index.ts";
</script>

<section
	class="bg-background relative isolate flex h-[420px] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-lg px-4 pb-28 text-center select-none md:h-[500px] md:gap-6 md:px-6 md:pb-24"
>
	<Dither
		pattern="horizon"
		colors={["var(--dither-low)", "var(--dither-mid)", "var(--dither-high)"]}
		class="-z-10 [--dither-high:#4c1d95] [--dither-low:#c4b5fd] [--dither-mid:#7c3aed] dark:[--dither-high:#ede9fe] dark:[--dither-low:#2e1065] dark:[--dither-mid:#8b5cf6]"
	/>
	<h1
		class="max-w-xl text-3xl font-semibold tracking-tighter text-balance sm:text-4xl md:text-6xl"
	>
		Light, rendered one dot at a time
	</h1>
	<p class="text-muted-foreground max-w-md text-sm text-balance md:text-base">
		An ordered dither that follows your theme and your brand colors.
	</p>
	<div class="flex flex-wrap justify-center gap-2 md:gap-3">
		<button
			type="button"
			class="bg-foreground text-background h-9 rounded-full px-4 text-sm font-medium whitespace-nowrap md:h-10 md:px-5"
		>
			Get started
		</button>
		<button
			type="button"
			class="bg-background/80 h-9 rounded-full border px-4 text-sm font-medium whitespace-nowrap backdrop-blur md:h-10 md:px-5"
		>
			Learn more
		</button>
	</div>
</section>

<script lang="ts">
	import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

	const path =
		"M104 150 C104 91 194 63 321 72 C457 82 535 102 535 151 C535 204 414 206 305 196 C187 185 104 205 104 150Z";
	const shapes = [
		{
			color: "oklch(0.620 0.110 57.2)",
			d: "M20 8 C23 15 18 22 11 21 C5 22 2 17 3 11 C4 5 8 3 13 3 C16 3 19 5 20 8Z M4 13 C4 7 8 4 13 4",
		},
		{
			color: "oklch(0.720 0.169 220.0)",
			d: "M4 5 L19.5 4 L20 19 L4.5 20Z M6 6 L17 5.4 M18.7 11 L19 18",
		},
		{
			color: "oklch(0.720 0.288 147.4)",
			d: "M12 3 C19 3 21 5 21 12 C21 18 19 21 12 21 C5 21 3 19 3 12 C3 5 5 3 12 3Z M5 15 Q4 8 7 6",
		},
		{
			color: "oklch(0.602 0.299 322.5)",
			d: "M11.7 3 L21 19 L3 20Z M6 18 L15 17.6 M13 6 L18.6 16",
		},
		{
			color: "oklch(0.630 0.276 17.9)",
			d: "M7 4 L17 3.8 L22 11.6 L17.4 20 L7 20.5 L2.5 12Z M8 5.4 L16.5 5 M18.8 15 L16.7 19",
		},
	];
	let responsive = $state(false);
</script>

<div class="relative w-full bg-zinc-50 pt-12 dark:bg-zinc-950">
	<MarqueeAlongSvgPath
		items={shapes}
		{path}
		viewBox="0 0 640 256"
		class="mx-auto h-56 w-full max-w-xs text-zinc-400 sm:h-64 dark:text-zinc-500"
		baseVelocity={8}
		repeat={4}
		showPath
		{responsive}
	>
		{#snippet children(shape)}
			<svg viewBox="0 0 24 24" class="size-7" aria-hidden="true">
				<path
					d={shape.d}
					fill="none"
					stroke={shape.color}
					stroke-width="1.25"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
		{/snippet}
	</MarqueeAlongSvgPath>

	<label
		class="absolute top-3 left-3 z-10 flex min-h-8 cursor-pointer items-center gap-2 rounded-lg bg-[#edf1ee] px-2.5 text-xs dark:bg-zinc-900"
	>
		<input
			type="checkbox"
			bind:checked={responsive}
			class="size-3.5 accent-zinc-700 dark:accent-zinc-300"
		/>
		Scale shapes
	</label>
</div>

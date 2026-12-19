<script lang="ts">
	import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

	const path =
		"M80 142 C80 70 246 43 390 53 C516 62 575 79 575 132 C575 194 442 213 303 213 C172 213 80 204 80 142Z";
	const shapes = [
		{
			color: "oklch(0.630 0.276 17.9)",
			d: "M20 8 C23 15 18 22 11 21 C5 22 2 17 3 11 C4 5 8 3 13 3 C16 3 19 5 20 8Z M4 13 C4 7 8 4 13 4",
		},
		{
			color: "oklch(0.720 0.159 203.3)",
			d: "M4 5 L19.5 4 L20 19 L4.5 20Z M6 6 L17 5.4 M18.7 11 L19 18",
		},
		{
			color: "oklch(0.539 0.271 279.3)",
			d: "M12 3 C19 3 21 5 21 12 C21 18 19 21 12 21 C5 21 3 19 3 12 C3 5 5 3 12 3Z M5 15 Q4 8 7 6",
		},
		{
			color: "oklch(0.865 0.198 90.4)",
			d: "M11.7 3 L21 19 L3 20Z M6 18 L15 17.6 M13 6 L18.6 16",
		},
		{
			color: "oklch(0.612 0.224 254.1)",
			d: "M7 4 L17 3.8 L22 11.6 L17.4 20 L7 20.5 L2.5 12Z M8 5.4 L16.5 5 M18.8 15 L16.7 19",
		},
	];
	let speed = $state(8);
</script>

<div class="relative w-full bg-zinc-50 pt-12 dark:bg-zinc-950">
	<MarqueeAlongSvgPath
		items={shapes}
		{path}
		viewBox="0 0 640 256"
		class="h-56 sm:h-64"
		repeat={4}
		responsive
		baseVelocity={speed}
	>
		{#snippet children(shape)}
			<svg viewBox="0 0 24 24" class="size-5 sm:size-6" aria-hidden="true">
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
		class="absolute top-3 left-3 z-10 flex min-h-8 items-center gap-2 rounded-lg bg-[#edf1ee] px-2.5 text-xs dark:bg-zinc-900"
	>
		<span>Speed</span>
		<input
			type="range"
			min="0"
			max="24"
			step="1"
			bind:value={speed}
			class="w-24 accent-zinc-700 sm:w-32 dark:accent-zinc-300"
		/>
		<span class="text-muted-foreground w-6 text-right tabular-nums" aria-hidden="true">
			{speed}
		</span>
	</label>
</div>

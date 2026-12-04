<script lang="ts">
	import { VariableFontAndCursor } from "#lib/components/fancy/variable-font-and-cursor/index.js";
	import { useMousePosition } from "#lib/hooks/use-mouse-position.svelte.js";

	let containerRef = $state<HTMLDivElement | null>(null);
	const mousePosition = useMousePosition(() => containerRef);
</script>

<div
	bind:this={containerRef}
	class="bg-background relative flex h-dvh w-dvw cursor-none items-center justify-center overflow-hidden rounded-lg p-24 font-sans"
>
	<VariableFontAndCursor
		class="text-5xl text-[#f97316] sm:text-7xl md:text-9xl"
		fontVariationMapping={{
			y: { name: "wght", min: 100, max: 900 },
			x: { name: "slnt", min: 0, max: -10 },
		}}
		{containerRef}
	>
		fancy!
	</VariableFontAndCursor>

	<div class="absolute bottom-8 left-8 flex flex-col font-mono">
		<span class="text-foreground/60 text-xs tabular-nums">
			x: {Math.round(mousePosition.x)}
		</span>
		<span class="text-foreground/60 text-xs tabular-nums">
			y: {Math.round(mousePosition.y)}
		</span>
	</div>

	<div
		class="bg-foreground/20 dark:bg-foreground absolute top-0 h-screen w-px -translate-x-1/2"
		style:left={`${mousePosition.x}px`}
	></div>
	<div
		class="bg-foreground/20 dark:bg-foreground absolute left-0 h-px w-screen -translate-y-1/2"
		style:top={`${mousePosition.y}px`}
	></div>
	<div
		class="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-xs bg-[#f97316]"
		style:top={`${mousePosition.y}px`}
		style:left={`${mousePosition.x}px`}
	></div>
</div>

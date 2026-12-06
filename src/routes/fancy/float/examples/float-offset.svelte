<script lang="ts">
	import { Float } from "#lib/components/fancy/float/index.js";

	const labels = [
		{ text: "motion-sv", position: "top-[10%] left-[8%]" },
		{ text: "svelte", position: "top-[18%] left-[65%]" },
		{ text: "runed", position: "top-[38%] left-[22%]" },
		{ text: "matter-js", position: "top-[48%] left-[72%]" },
		{ text: "tailwindcss", position: "top-[68%] left-[12%]" },
		{ text: "bits-ui", position: "top-[78%] left-[58%]" },
		{ text: "shadcn-svelte", position: "top-[88%] left-[30%]" },
		{ text: "lenis", position: "top-[8%] left-[42%]" },
		{ text: "lucide-svelte", position: "top-[58%] left-[40%]" },
	] as const;
</script>

<div class="relative h-125 w-full overflow-hidden bg-white dark:bg-neutral-950">
	{#each labels as label, index (label.text)}
		<Float
			timeOffset={index * 0.8}
			amplitude={[15 + (index % 3) * 5, 25 + (index % 4) * 7, 20 + (index % 2) * 10]}
			rotationRange={[10 + (index % 2) * 5, 12 + (index % 3) * 3, 5 + (index % 2) * 2]}
			speed={0.3 + (index % 4) * 0.1}
			class={`absolute ${label.position} cursor-pointer text-base font-light text-[#0015ff] hover:underline sm:text-xl md:text-2xl`}
		>
			<p>{label.text}</p>
		</Float>
	{/each}
</div>

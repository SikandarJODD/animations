<script lang="ts">
	import {
		Gravity,
		MatterBody,
	} from "#lib/components/fancy/cursor-attractor-and-gravity/index.js";
	import { motion, useReducedMotion } from "motion-sv";

	const reducedMotion = useReducedMotion();
	const words = [
		{ text: "we" },
		{ text: "analyze" },
		{ text: "millions", highlight: true },
		{ text: "of", highlight: true },
		{ text: "data", highlight: true },
		{ text: "points", highlight: true },
		{ text: "per" },
		{ text: "second" },
		{ text: "to" },
		{ text: "provide" },
		{ text: "you" },
		{ text: "with" },
		{ text: "the" },
		{ text: "most" },
		{ text: "accurate" },
		{ text: "insights." },
	];

	const particles = Array.from({ length: 72 }, (_, index) => ({
		size: 10 + ((index * 17) % 31),
		x: `${(index * 37) % 96}%`,
		y: `${(index * 61) % 92}%`,
	}));
</script>

<div
	class="relative flex h-150 w-full items-center justify-center overflow-hidden bg-white dark:bg-neutral-950"
>
	<Gravity
		attractorStrength={0}
		cursorStrength={0.0004}
		cursorFieldRadius={200}
		class="absolute inset-0"
	>
		{#each particles as particle, index (index)}
			<MatterBody
				matterBodyOptions={{ friction: 0.5, restitution: 0.2 }}
				x={particle.x}
				y={particle.y}
				bodyType="circle"
			>
				<div
					class="rounded-full bg-neutral-200 dark:bg-neutral-800"
					style:width={`${particle.size}px`}
					style:height={`${particle.size}px`}
				></div>
			</MatterBody>
		{/each}
	</Gravity>

	<p
		class="z-10 flex w-full max-w-2xl flex-wrap justify-center px-8 text-center text-lg sm:text-xl"
	>
		{#each words as word, index (index)}
			<motion.span
				initial={reducedMotion.current ? false : { opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: reducedMotion.current ? 0 : 0.5, delay: index * 0.05 }}
				class={`mr-1 ${word.highlight ? "text-[#0015ff]" : ""}`}
			>
				{word.text}
			</motion.span>
		{/each}
	</p>
</div>

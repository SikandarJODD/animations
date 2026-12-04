<script lang="ts">
	import {
		Gravity,
		MatterBody,
	} from "#lib/components/fancy/cursor-attractor-and-gravity/index.js";
	import { exampleImages } from "#lib/utils/demo-image.js";

	const portraits = Array.from({ length: 32 }, (_, index) => ({
		...exampleImages[index % exampleImages.length],
		size: 28 + ((index * 13) % 34),
		x: `${4 + ((index * 29) % 58)}%`,
		y: `${4 + ((index * 47) % 38)}%`,
	}));
</script>

<div class="relative h-150 w-full overflow-hidden bg-white dark:bg-neutral-950">
	<p class="absolute top-1/2 right-8 z-10 -translate-y-1/2 text-2xl sm:right-16 sm:text-3xl">
		join the <span class="font-calendas italic">community</span>
	</p>

	<Gravity
		attractorPoint={{ x: "33%", y: "50%" }}
		attractorStrength={0.0005}
		cursorStrength={-0.004}
		cursorFieldRadius={160}
	>
		{#each portraits as portrait, index (index)}
			<MatterBody
				matterBodyOptions={{ friction: 0.5, restitution: 0.2 }}
				x={portrait.x}
				y={portrait.y}
				bodyType="circle"
			>
				<img
					src={portrait.url}
					alt={portrait.title}
					class="rounded-full object-cover"
					style:width={`${portrait.size}px`}
					style:height={`${portrait.size}px`}
					draggable="false"
				/>
			</MatterBody>
		{/each}
	</Gravity>
</div>

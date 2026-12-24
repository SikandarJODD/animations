<script lang="ts">
	import { ImageTrail, ImageTrailItem } from "#lib/components/fancy/image-trail/index.js";
	import { exampleImages } from "#lib/utils/demo-image.js";

	const images = [...exampleImages, ...exampleImages];
</script>

<div class="relative h-[620px] w-full overflow-hidden bg-white text-neutral-950">
	<ImageTrail
		threshold={80}
		keyframes={{ opacity: [0, 1, 1, 0], scale: [1, 1, 2] }}
		keyframesOptions={{ duration: 2 }}
		repeatChildren={1}
	>
		{#each images as image, index (`${image.url}-${index}`)}
			<ImageTrailItem>
				<div class="h-20 w-20 overflow-hidden sm:h-24 sm:w-28">
					<img src={image.url} alt={image.title} class="h-full w-full object-cover" />
				</div>
			</ImageTrailItem>
		{/each}
	</ImageTrail>
	<p
		data-slot="image-trail-preview-title"
		class="pointer-events-none absolute top-1/2 left-1/2 z-100 -translate-x-1/2 -translate-y-1/2 text-5xl sm:text-9xl"
	>
		albums
	</p>
</div>

<script lang="ts">
	import { DragElements } from "#lib/components/fancy/drag-elements/index.js";
	import { exampleImages } from "#lib/utils/demo-image.js";

	const photos = exampleImages.slice(0, 6).map((image, index) => ({
		...image,
		rotation: [-8, 5, -3, 9, -6, 4][index],
	}));
</script>

<div class="relative h-150 w-full overflow-hidden bg-[#eeeeee] text-neutral-900">
	<h2
		class="absolute top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2 text-center text-xl uppercase sm:text-3xl"
	>
		all your <span class="font-bold">memories.</span>
	</h2>

	<DragElements items={photos} dragMomentum={false}>
		{#snippet children(photo)}
			<figure
				class="w-28 bg-white p-3 pb-8 shadow-2xl sm:w-36"
				style:transform={`rotate(${photo.rotation}deg)`}
			>
				<img
					src={photo.url}
					alt={photo.title}
					class="aspect-[4/5] w-full object-cover"
					draggable="false"
				/>
			</figure>
		{/snippet}
	</DragElements>
</div>

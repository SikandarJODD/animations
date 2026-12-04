<script lang="ts">
	import {
		BoxCarousel,
		type CarouselItem,
	} from "#lib/components/fancy/box-carousel/index.js";
	import { MediaQuery } from "svelte/reactivity";
	import { fade } from "svelte/transition";

	const carouselItems: CarouselItem[] = [
		{
			id: "1",
			type: "video",
			src: "https://cdn.cosmos.so/3fe9c8a8-b562-4090-a5ac-5bbdf655a938.mp4",
			alt: "@portalsandpaths",
		},
		{
			id: "2",
			type: "video",
			src: "https://cdn.cosmos.so/594e87df-e8ca-4d03-8137-f78b5dab6793.mp4",
			alt: "@studio.size",
		},
		{
			id: "3",
			type: "image",
			src: "https://cdn.cosmos.so/92162e2e-abf6-4b98-a557-bfe25a336608?format=jpeg",
			alt: "@david_wise",
		},
		{
			id: "4",
			type: "video",
			src: "https://cdn.cosmos.so/aae0a1e6-d03d-43ae-aa7f-21627a950730.mp4",
			alt: "@svenvranjes",
		},
		{
			id: "5",
			type: "image",
			src: "https://cdn.cosmos.so/7a5f1a73-ca73-466b-afaf-2b3d0639aa1a?format=jpeg",
			alt: "@deconstructie",
		},
	];

	let currentIndex = $state(0);
	let isSmallScreen = new MediaQuery("(max-width: 767px)");
	let width = $derived(isSmallScreen.current ? 200 : 350);
	let height = $derived(isSmallScreen.current ? 150 : 250);
</script>

<div
	class="flex min-h-150 w-full items-center justify-center overflow-hidden bg-[#fefefe] p-6 text-neutral-500"
>
	<div class="space-y-20">
		<div class="flex justify-center">
			<BoxCarousel
				items={carouselItems}
				{width}
				{height}
				direction="right"
				onIndexChange={(index) => (currentIndex = index)}
				enableDrag
				perspective={1000}
			/>
		</div>

		<div class="flex w-full items-start justify-center">
			{#key currentIndex}
				<span
					in:fade={{ duration: 200 }}
					out:fade={{ duration: 200 }}
					class="rounded-xl bg-gray-200 px-3 py-1.5 text-sm text-black"
				>
					{carouselItems[currentIndex]?.alt}
				</span>
			{/key}
		</div>
	</div>
</div>

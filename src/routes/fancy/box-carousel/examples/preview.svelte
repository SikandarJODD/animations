<script lang="ts">
	import { Bug, BugOff } from "@lucide/svelte";
	import {
		BoxCarousel,
		type BoxCarouselRef,
		type CarouselItem,
	} from "#lib/components/fancy/box-carousel/index.js";
	import { MediaQuery } from "svelte/reactivity";

	const carouselItems: CarouselItem[] = [
		{
			id: "1",
			type: "image",
			src: "https://cdn.cosmos.so/778d0640-d4b8-45b4-8bbe-862e759c231d?format=jpeg",
			alt: "Blurry poster",
		},
		{
			id: "2",
			type: "image",
			src: "https://cdn.cosmos.so/27ac2696-1f2b-498e-8d3d-11f2dd358ab9?format=jpeg",
			alt: "Abstract blurry figure",
		},
		{
			id: "3",
			type: "image",
			src: "https://cdn.cosmos.so/c48b739d-202d-4340-ab6b-afa34f0d7142?format=jpeg",
			alt: "Long exposure photo of a person",
		},
		{
			id: "4",
			type: "image",
			src: "https://cdn.cosmos.so/5332f9ac-7823-4635-871d-d4b3032e1c62?format=jpeg",
			alt: "Blurry portrait photo of a person",
		},
		{
			id: "5",
			type: "image",
			src: "https://cdn.cosmos.so/d9ed937e-7c3b-4f64-a4f3-708d639f13a1?format=jpeg",
			alt: "Long exposure shots with multiple people",
		},
		{
			id: "6",
			type: "image",
			src: "https://cdn.cosmos.so/33b43e2a-da66-42d9-a0b1-08165d80b0aa?format=jpeg",
			alt: "Close-up blurry photo of a person poster",
		},
		{
			id: "7",
			type: "image",
			src: "https://cdn.cosmos.so/40342df7-2ea2-4297-add2-fe17cdc62551?format=jpeg",
			alt: "Long exposure shot of a motorcyclist",
		},
	];

	let carousel: BoxCarouselRef;
	let debug = $state(false);
	let isSmallScreen = new MediaQuery("(max-width: 767px)");
	let width = $derived(isSmallScreen.current ? 200 : 350);
	let height = $derived(isSmallScreen.current ? 150 : 250);
</script>

<div
	class="relative flex min-h-150 w-full items-center justify-center overflow-hidden bg-[#fefefe] p-6 text-neutral-500"
>
	<button
		type="button"
		onclick={() => (debug = !debug)}
		class="absolute top-4 left-4 cursor-pointer rounded-full border border-black p-1.5 text-black transition-colors duration-300 hover:bg-gray-100 active:scale-95"
		title={debug ? "Debug Mode: ON" : "Debug Mode: OFF"}
		aria-label={debug ? "Turn debug mode off" : "Turn debug mode on"}
	>
		{#if debug}
			<Bug size={12} />
		{:else}
			<BugOff size={12} />
		{/if}
	</button>

	<div class="space-y-24">
		<div class="flex justify-center pt-20">
			<BoxCarousel
				bind:this={carousel}
				items={carouselItems}
				{width}
				{height}
				direction="right"
				{debug}
				enableDrag
				perspective={1000}
			/>
		</div>

		<div class="flex justify-center gap-2">
			<button
				type="button"
				onclick={() => carousel.prev()}
				class="cursor-pointer rounded-full border border-black px-2 py-0.5 text-xs text-black transition-colors duration-300 hover:bg-gray-100 active:scale-95"
			>
				Prev
			</button>
			<button
				type="button"
				onclick={() => carousel.next()}
				class="cursor-pointer rounded-full border border-black px-2 py-0.5 text-xs text-black transition-colors duration-300 hover:bg-gray-100 active:scale-95"
			>
				Next
			</button>
		</div>
	</div>
</div>

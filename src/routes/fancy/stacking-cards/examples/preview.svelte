<script lang="ts">
	// author: Khoa Phan <https://www.pldkhoa.dev>
	import { StackingCardItem, StackingCards } from "#lib/components/fancy/stacking-cards/index.js";

	const cards = [
		{
			bgColor: "bg-[#f97316]",
			title: "The Guiding Light",
			description:
				"Lighthouses have stood as beacons of hope for centuries, guiding sailors safely through treacherous waters.",
			image: "https://plus.unsplash.com/premium_vector-1739262161806-d954eb02427c?w=800&auto=format&fit=crop&q=60",
		},
		{
			bgColor: "bg-[#0015ff]",
			title: "Life Beneath the Waves",
			description:
				"The ocean is home to an incredible variety of marine life, with each species maintaining the balance of underwater ecosystems.",
			image: "https://plus.unsplash.com/premium_vector-1739200616200-69a138d91627?w=800&auto=format&fit=crop&q=60",
		},
		{
			bgColor: "bg-[#ff5941]",
			title: "Alone on the Open Sea",
			description:
				"Drifting across the endless horizon is a test of courage and resilience, where solitude becomes a source of reflection.",
			image: "https://plus.unsplash.com/premium_vector-1738597190290-a3b571590b9e?w=800&auto=format&fit=crop&q=60",
		},
		{
			bgColor: "bg-[#1f464d]",
			title: "The Art of Sailing",
			description:
				"Harnessing the wind, sailing is both a skill and an adventure—a timeless way to explore the vast blue expanse.",
			image: "https://plus.unsplash.com/premium_vector-1738935247245-97940c74cced?w=800&auto=format&fit=crop&q=60",
		},
		{
			bgColor: "bg-[#0015ff]",
			title: "The Era of Whaling",
			description:
				"Modern conservation efforts protect these majestic creatures and reflect a growing respect for marine life.",
			image: "https://plus.unsplash.com/premium_vector-1738935247692-1c2f2c924fd8?w=800&auto=format&fit=crop&q=60",
		},
	];

	let container = $state<HTMLDivElement | null>(null);
</script>

<div bind:this={container} class="h-[620px] w-full overflow-auto bg-white text-white">
	{#if container}
		<StackingCards totalCards={cards.length} scrollOptions={{ container }}>
			<div
				class="relative z-10 flex h-[620px] w-full items-center justify-center text-2xl font-bold whitespace-pre text-[#ff5941] uppercase md:text-7xl"
			>
				Scroll down ↓
			</div>

			{#each cards as card, index (card.title)}
				<StackingCardItem {index} class="h-[620px]">
					<div
						class="relative mx-auto flex h-[80%] w-11/12 flex-col rounded-3xl px-8 py-10 sm:h-[70%] sm:flex-row {card.bgColor}"
					>
						<div class="flex flex-1 flex-col justify-center">
							<h3 class="mb-5 text-2xl font-bold">{card.title}</h3>
							<p>{card.description}</p>
						</div>
						<div
							class="relative aspect-video w-full overflow-hidden rounded-xl sm:w-1/2"
						>
							<img
								src={card.image}
								alt={card.title}
								class="h-full w-full object-cover"
							/>
						</div>
					</div>
				</StackingCardItem>
			{/each}

			<div class="relative h-80 w-full overflow-hidden">
				<h2
					class="absolute bottom-0 left-0 translate-y-1/3 text-[80px] text-[#ff5941] sm:text-[192px]"
				>
					fancy
				</h2>
			</div>
		</StackingCards>
	{/if}
</div>

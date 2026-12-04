<script lang="ts">
	import { ScrollAndSwap } from "#lib/components/fancy/scroll-and-swap/index.js";
	import Lenis from "lenis";
	import { onMount } from "svelte";

	const names = [
		"Alexandra Rodriguez",
		"Benjamin Chen",
		"Catherine Williams",
		"David Martinez",
		"Elena Petrov",
		"Francesco Rossi",
		"Gabriela Santos",
		"Henrik Larsson",
		"Isabella Thompson",
		"James Anderson",
		"Katarina Novak",
		"Leonardo Silva",
		"Maria Gonzalez",
		"Nikolai Volkov",
		"Olivia Johnson",
		"Pablo Hernandez",
		"Qiana Washington",
		"Ricardo Lopez",
		"Sophia Kim",
		"Thomas Mueller",
		"Ursula Schmidt",
		"Viktor Petersen",
		"Wen Li",
		"Xavier Dubois",
		"Yasmin Hassan",
		"Zachary Brown",
		"Amelia Davis",
		"Bruno Costa",
		"Clara Johansson",
		"Diego Morales",
		"Evelyn Taylor",
		"Felix Wagner",
		"Grace Wilson",
		"Hugo Andersen",
		"Iris Nakamura",
		"Julian Beck",
		"Kira Popovic",
		"Lucas Garcia",
		"Maya Patel",
		"Nathan Clark",
		"Ophelia Martin",
		"Pietro Romano",
		"Quinn O'Brien",
		"Rosa Fernandez",
		"Sebastian Lee",
		"Tara Mitchell",
		"Ulrich Weber",
		"Valentina Rosso",
		"William Jones",
		"Xiomara Reyes",
		"Yuki Tanaka",
		"Zara Ahmed",
	];

	let container = $state<HTMLDivElement | null>(null);

	onMount(() => {
		if (!container) return;

		const lenis = new Lenis({
			autoRaf: true,
			wrapper: container,
			duration: 3,
			orientation: "vertical",
			gestureOrientation: "vertical",
			smoothWheel: true,
			touchMultiplier: 2,
		});

		return () => lenis.destroy();
	});
</script>

<div
	bind:this={container}
	class="relative h-[620px] w-full overflow-auto overscroll-contain rounded-lg bg-blue-500 p-4 text-white"
>
	<div class="relative flex min-h-[200vh] items-start justify-center pt-80 uppercase">
		<p class="absolute top-4 left-4 text-xl font-bold">Scroll slowly</p>
		{#if container}
			<div
				class="flex flex-col items-center justify-center text-3xl leading-none font-bold md:text-4xl xl:text-5xl"
			>
				{#each names as name}
					<ScrollAndSwap
						text={name}
						offset={["0 0.2", "0 0.8"]}
						scrollContainer={container}
						class="leading-tight"
					/>
				{/each}
			</div>
		{/if}
	</div>
</div>

<script lang="ts">
	import { NumberTicker } from "#lib/components/fancy/number-ticker/index.js";
	import { motion, useInView } from "motion-sv";
	import type { Component } from "svelte";

	type Props = {
		title: string;
		icon: Component;
		from: number;
		target: number;
		prefix: string;
		suffix: string;
		gradient: string;
		large?: boolean;
		index: number;
	};

	let {
		title,
		icon: Icon,
		from,
		target,
		prefix,
		suffix,
		gradient,
		large = false,
		index,
	}: Props = $props();
	let cardRef = $state<HTMLDivElement | null>(null);
	let tickerRef = $state<{ startAnimation: () => void } | null>(null);
	let inView = useInView(
		() => cardRef,
		() => ({ once: false })
	);

	$effect(() => {
		if (inView.current) tickerRef?.startAnimation();
	});
</script>

<div bind:this={cardRef} class:col-span-2={large} class:row-span-2={large}>
	<motion.div
		initial={{ opacity: 0, y: 10 }}
		animate={{ opacity: 1, y: 0 }}
		transition={{ duration: 0.5, delay: index * 0.1 }}
		class="flex h-full flex-col justify-between bg-linear-to-b from-50% to-130% p-6 text-neutral-950 {gradient}"
	>
		<div class="mb-4 flex items-center justify-between">
			<h3 class="text-xs md:text-sm">{title}</h3>
			<Icon class="h-4 w-4" />
		</div>
		<div
			class:text-2xl={large}
			class:md:text-5xl={large}
			class:text-xl={!large}
			class:md:text-3xl={!large}
		>
			{prefix}<NumberTicker
				bind:this={tickerRef}
				{from}
				{target}
				transition={{ duration: 3, ease: "easeInOut", type: "tween", delay: index * 0.2 }}
				class="tabular-nums"
				autoStart={false}
			/>{suffix}
		</div>
	</motion.div>
</div>

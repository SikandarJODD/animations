<script lang="ts">
	import { Activity, ArrowDownRight, DollarSign, TrendingUp, Zap } from "@lucide/svelte";
	import MetricCard from "./metric-card.svelte";

	const cards = [
		{
			title: "Revenue",
			icon: DollarSign,
			from: 0,
			target: 1250321,
			prefix: "$",
			suffix: "",
			gradient: "from-gray-100 to-blue-400",
			large: true,
		},
		{
			title: "Conversion Rate",
			icon: TrendingUp,
			from: 0,
			target: 13,
			prefix: "",
			suffix: "%",
			gradient: "from-gray-100 to-purple-200",
		},
		{
			title: "Bounce Rate",
			icon: ArrowDownRight,
			from: 100,
			target: 36,
			prefix: "",
			suffix: "%",
			gradient: "from-gray-100 to-orange-200",
		},
		{
			title: "Avg. Session Duration",
			icon: Zap,
			from: 0,
			target: 245,
			prefix: "",
			suffix: "s",
			gradient: "from-gray-100 to-purple-200",
		},
		{
			title: "New Users",
			icon: TrendingUp,
			from: 0,
			target: 15420,
			prefix: "",
			suffix: "",
			gradient: "from-gray-100 to-orange-200",
		},
		{
			title: "Active Users",
			icon: Activity,
			from: 0,
			target: 8750,
			prefix: "",
			suffix: "",
			gradient: "from-gray-100 to-blue-200",
		},
	];
</script>

<div class="h-[620px] w-full bg-white">
	<div class="grid h-full grid-cols-3 grid-rows-2">
		{#each cards as card, index (card.title)}
			<MetricCard {...card} {index} />
		{/each}
	</div>
</div>

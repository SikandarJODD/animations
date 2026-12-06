<script lang="ts">
	import { DragElements } from "#lib/components/fancy/drag-elements/index.js";

	const labels = [
		{ text: "super fun ✿", rotation: -2 },
		{ text: "funky time! ✴", rotation: 2 },
		{ text: "awesome ✺", rotation: -4 },
	];
</script>

<div class="h-125 w-full overflow-hidden bg-[#1f464d] text-[#1f464d]">
	<DragElements items={labels} dragMomentum>
		{#snippet children(label)}
			<div
				class="w-max rounded-full bg-[#e794da] px-6 py-3 text-2xl whitespace-nowrap shadow-lg sm:px-8 sm:py-4 sm:text-4xl"
				style:transform={`rotate(${label.rotation}deg)`}
			>
				{label.text}
			</div>
		{/snippet}
	</DragElements>
</div>

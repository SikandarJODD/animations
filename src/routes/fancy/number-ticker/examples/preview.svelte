<script lang="ts">
	import { NumberTicker } from "#lib/components/fancy/number-ticker/index.js";
</script>

<div class="flex h-[500px] w-full items-center justify-center bg-white p-10">
	<p class="flex w-full justify-center text-7xl text-[#1f464d] tabular-nums md:text-9xl">
		<NumberTicker
			from={0}
			target={100}
			autoStart
			transition={{ duration: 3.5, type: "tween", ease: "easeInOut" }}
		/>
		%
	</p>
</div>

<script lang="ts">
	import { NumberTicker } from "#lib/components/fancy/number-ticker/index.js";
</script>

<div class="flex min-h-80 items-center justify-center bg-white text-7xl text-[#1f464d] tabular-nums sm:text-8xl">
	<NumberTicker
		from={0}
		target={125}
		autoStart
		transition={{ duration: 2.5, type: "tween", ease: "easeInOut" }}
	/>
	<span class="ml-2 text-2xl sm:text-3xl">components</span>
</div>

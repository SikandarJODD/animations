<script lang="ts">
	import { RandomLetterSwapPingPong } from "#lib/components/fancy/random-letter-swap-ping-pong/index.js";
</script>

<div class="flex h-120 w-full items-center justify-center bg-white font-serif text-3xl md:text-5xl">
	<div class="flex flex-col items-center gap-2 text-blue-600">
		<RandomLetterSwapPingPong label="Ping pong animation" />
		<RandomLetterSwapPingPong
			label="Comes from the bottom"
			reverse={false}
			class="italic"
		/>
	</div>
</div>

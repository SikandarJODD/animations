<script lang="ts">
	import { LetterSwapPingPong } from "#lib/components/fancy/letter-swap-ping-pong/index.js";
</script>

<div
	class="font-calendas flex h-120 w-full items-center justify-center bg-white text-xl md:text-3xl"
>
	<div class="flex flex-col gap-2 text-[#0015ff]">
		<LetterSwapPingPong
			label="More text?"
			staggerFrom="center"
			reverse={false}
			class="font-overused-grotesk font-bold"
		/>
		<LetterSwapPingPong label="Oh, seriously?!" staggerFrom="last" />
	</div>
</div>

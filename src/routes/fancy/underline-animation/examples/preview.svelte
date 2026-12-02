<script lang="ts">
	import {
		CenterUnderline,
		ComesInGoesOutUnderline,
		GoesOutComesInUnderline,
	} from "#lib/components/fancy/underline-animation/index.js";
</script>

<div class="flex h-80 w-full flex-col items-center justify-center gap-5 rounded-lg bg-white text-2xl text-[#0015ff] md:text-4xl">
	<CenterUnderline>Center reveal</CenterUnderline>
	<ComesInGoesOutUnderline direction="left">Comes in, goes out</ComesInGoesOutUnderline>
	<GoesOutComesInUnderline direction="right">Goes out, comes in</GoesOutComesInUnderline>
</div>

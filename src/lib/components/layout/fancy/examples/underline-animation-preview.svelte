<script lang="ts">
	import {
		CenterUnderline,
		ComesInGoesOutUnderline,
		GoesOutComesInUnderline,
	} from "#lib/components/fancy/underline-animation/index.js";
</script>

<div class="flex min-h-80 items-center justify-center bg-white text-xl text-blue-700 sm:text-2xl">
	<nav class="flex flex-col items-start gap-3">
		<CenterUnderline as="a" href="/fancy">Components</CenterUnderline>
		<ComesInGoesOutUnderline as="a" href="/fancy" direction="right">
			Documentation
		</ComesInGoesOutUnderline>
		<GoesOutComesInUnderline as="a" href="/fancy" direction="left">
			Examples
		</GoesOutComesInUnderline>
	</nav>
</div>

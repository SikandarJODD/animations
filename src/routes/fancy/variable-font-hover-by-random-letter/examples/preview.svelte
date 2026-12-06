<script lang="ts">
	import { VariableFontHoverByRandomLetter } from "#lib/components/fancy/variable-font-hover-by-random-letter/index.js";
</script>

<div
	class="h-dvh w-dvw items-center justify-center rounded-lg bg-white bg-linear-to-br p-24 font-sans text-[#1f464d]"
>
	<div class="flex h-full w-full items-center justify-center">
		<VariableFontHoverByRandomLetter
			label="Let's Go!"
			staggerDuration={0.03}
			class="flex cursor-pointer items-center justify-center rounded-full px-8 py-5 align-text-top text-4xl sm:text-5xl md:text-7xl"
			fromFontVariationSettings="'wght' 400, 'slnt' 0"
			toFontVariationSettings="'wght' 900, 'slnt' 0"
		/>
	</div>
</div>

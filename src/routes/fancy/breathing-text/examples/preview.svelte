<script lang="ts">
	import { BreathingText } from "#lib/components/fancy/breathing-text/index.js";
</script>

<div
	class="font-overused-grotesk flex h-80 w-full items-center justify-center bg-white text-3xl text-black sm:text-4xl md:text-5xl"
>
	<BreathingText
		staggerDuration={0.08}
		fromFontVariationSettings="'wght' 100, 'slnt' 0"
		toFontVariationSettings="'wght' 800, 'slnt' -10"
	>
		overused grotesk
	</BreathingText>
</div>

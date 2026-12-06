<script lang="ts">
	import { BreathingText } from "#lib/components/fancy/breathing-text/index.js";
</script>

<div class="font-overused-grotesk flex min-h-80 items-center justify-center bg-white px-6 text-center text-4xl text-black sm:text-5xl">
	<BreathingText
		staggerDuration={0.08}
		fromFontVariationSettings="'wght' 100, 'slnt' 0"
		toFontVariationSettings="'wght' 800, 'slnt' -10"
	>
		breathe slowly
	</BreathingText>
</div>

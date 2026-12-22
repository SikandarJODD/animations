<script lang="ts">
	import { MorphingText } from "#lib/components/magic/morphing-text/index.js";

	const texts = ["Learn", "Grow", "Enjoy", "Live"];
</script>

<div class="flex w-full items-center justify-center px-2">
	<MorphingText
		{texts}
		class="font-figtree h-[1em]! text-[clamp(2rem,20cqw,6rem)]! font-medium"
	/>
</div>

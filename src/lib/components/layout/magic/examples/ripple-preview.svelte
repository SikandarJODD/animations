<script lang="ts">
	import { Ripple } from "#lib/components/magic/ripple/index.js";
</script>

<div class="relative size-full overflow-hidden">
	<Ripple
		mainCircleSize={84}
		mainCircleOpacity={0.18}
		numCircles={5}
		class="mask-[radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
	/>
</div>

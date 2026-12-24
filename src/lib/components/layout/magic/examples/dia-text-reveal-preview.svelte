<script lang="ts">
	import { DiaTextRevealCss } from "#lib/components/magic/dia-text-reveal-css/index.js";
</script>

<div class="text-foreground flex min-h-80 items-center justify-center">
	<h2 class="text-center text-3xl font-semibold tracking-tight md:text-4xl">
		Learn to
		<DiaTextRevealCss
			repeat
			once={false}
			repeatDelay={1.2}
			text={["build faster", "ship smarter", "scale easier"]}
		/>
	</h2>
</div>

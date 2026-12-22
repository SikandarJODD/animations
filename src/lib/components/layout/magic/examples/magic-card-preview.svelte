<script lang="ts">
	import { MagicCard } from "#lib/components/magic/magic-card/index.js";
</script>

<div class="flex w-full justify-center px-3 sm:px-6">
	<MagicCard
		gradientSize={220}
		gradientColor="var(--foreground)"
		gradientOpacity={0.06}
		gradientFrom="var(--foreground)"
		gradientTo="var(--border)"
		class="w-full max-w-xl rounded-lg"
	>
		<div class="flex min-h-60 items-center justify-center p-6 text-sm">move your pointer</div>
	</MagicCard>
</div>

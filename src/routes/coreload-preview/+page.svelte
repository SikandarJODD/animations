<script lang="ts">
	import CoreloadSponsorFrame, {
		type CoreloadFrameVariant,
	} from "#lib/components/main/coreload/coreload-sponsor-frame.svelte";
	import CoreloadSponsor from "#lib/components/main/coreload/coreload-sponsor.svelte";

	let variant = $state<CoreloadFrameVariant>("soft");
</script>

<svelte:head>
	<title>Coreload sponsor preview</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="grid min-h-dvh place-items-center p-4">
	<div class="grid w-full max-w-56 items-start gap-4 sm:max-w-[29rem] sm:grid-cols-2">
		<CoreloadSponsor />
		<div class="grid gap-3">
			<CoreloadSponsorFrame {variant} />
			<label class="text-muted-foreground flex items-center justify-between gap-2 text-xs">
				Frame style
				<select
					class="border-border bg-background text-foreground rounded-md border px-2 py-1.5"
					bind:value={variant}
				>
					<option value="strong">Strong</option>
					<option value="soft">Soft</option>
					<option value="monochrome">Monochrome</option>
				</select>
			</label>
		</div>
	</div>
</div>

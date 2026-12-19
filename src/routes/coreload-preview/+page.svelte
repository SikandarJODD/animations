<script lang="ts">
	import CoreloadSponsorFrame from "#lib/components/main/coreload/coreload-sponsor-frame.svelte";
	import CoreloadSponsor from "#lib/components/main/coreload/coreload-sponsor.svelte";
</script>

<svelte:head>
	<title>Coreload sponsor preview</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="grid min-h-dvh place-items-center p-4">
	<div class="grid w-full max-w-56 items-start gap-4 sm:max-w-[29rem] sm:grid-cols-2">
		<CoreloadSponsor />
		<CoreloadSponsorFrame />
	</div>
</div>

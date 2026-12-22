<script lang="ts">
	import Image from "#lib/assets/pixel-image-demo.jpg";
	import PixelImage from "#lib/components/magic/pixel-image/pixel-image.svelte";
</script>

<div
	class="bg-muted/20 dark:bg-muted/10 [container-type:size] flex size-full items-center justify-center p-4 [&>div]:size-[min(100cqw,100cqh,24rem)]"
>
	<PixelImage src={Image} customGrid={{ rows: 8, cols: 8 }} grayscaleAnimation />
</div>

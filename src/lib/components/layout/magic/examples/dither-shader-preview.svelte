<script lang="ts">
	import image from "#lib/assets/pixel-image-demo.jpg";
	import { DitherShader } from "#lib/components/magic/dither-shader/index.js";
</script>

<DitherShader
	src={image}
	gridSize={3}
	colorMode="duotone"
	primaryColor="#121629"
	secondaryColor="#a8efd0"
/>

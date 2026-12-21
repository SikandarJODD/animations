<script lang="ts">
	import type { SVGAttributes } from "svelte/elements";

	let props: SVGAttributes<SVGSVGElement> = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
	<g
		fill="none"
		stroke="currentColor"
		stroke-linecap="round"
		stroke-linejoin="round"
		stroke-width="2"
		><path
			fill="currentColor"
			fill-opacity=".4"
			d="M23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1C18.0751 1 23 5.92487 23 12Z"
			stroke="none"
		/><path d="M8 12L10.6667 15L16 9" /></g
	></svg
>

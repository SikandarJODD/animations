<script lang="ts">
	import type { SVGAttributes } from "svelte/elements";

	let props: SVGAttributes<SVGSVGElement> = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 16 16" {...props}>
	<g fill="none"
		><defs
			><mask id="SVGB1qaJepy" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"
				><rect width="20" height="20" x="-2" y="-2" fill="#fff" /><path
					fill="#000"
					d="M2 11.25A2.75 2.75 0 1 1 7.5 11.25A2.75 2.75 0 1 1 2 11.25Z"
				/></mask
			><mask id="SVGH9dT2N5s" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"
				><rect width="20" height="20" x="-2" y="-2" fill="#fff" /><path
					fill="#000"
					d="M8.5 11.2C8.5 10.085 8.5 9.379 8.939 8.939C9.379 8.5 10.085 8.5 11.2 8.5L11.3 8.5C12.415 8.5 13.121 8.5 13.561 8.939C14 9.379 14 10.085 14 11.2L14 11.3C14 12.415 14 13.121 13.561 13.561C13.121 14 12.415 14 11.3 14L11.2 14C10.085 14 9.379 14 8.939 13.561C8.5 13.121 8.5 12.415 8.5 11.3Z"
				/></mask
			></defs
		><g mask="url(#SVGH9dT2N5s)" transform="translate(-.664 -.664)scale(1.083)"
			><g mask="url(#SVGB1qaJepy)"
				><path
					fill="currentColor"
					d="M6.638 2.998C7.2 2.347 7.542 1.95 8 1.95C8.458 1.95 8.8 2.347 9.362 2.998L10.68 4.524C11.741 5.752 12.242 6.332 11.975 6.916C11.707 7.5 10.941 7.5 9.318 7.5L6.682 7.5C5.059 7.5 4.293 7.5 4.025 6.916C3.758 6.332 4.259 5.752 5.32 4.524Z"
				/></g
			></g
		><g mask="url(#SVGH9dT2N5s)" transform="translate(-.664 -.664)scale(1.083)"
			><path
				fill="currentColor"
				d="M2 11.25A2.75 2.75 0 1 1 7.5 11.25A2.75 2.75 0 1 1 2 11.25Z"
				opacity=".4"
			/></g
		><path
			fill="currentColor"
			d="M8.5 11.2C8.5 10.085 8.5 9.379 8.939 8.939C9.379 8.5 10.085 8.5 11.2 8.5L11.3 8.5C12.415 8.5 13.121 8.5 13.561 8.939C14 9.379 14 10.085 14 11.2L14 11.3C14 12.415 14 13.121 13.561 13.561C13.121 14 12.415 14 11.3 14L11.2 14C10.085 14 9.379 14 8.939 13.561C8.5 13.121 8.5 12.415 8.5 11.3Z"
			opacity=".4"
			transform="translate(-.664 -.664)scale(1.083)"
		/></g
	>
</svg>

<script lang="ts" module>
	import type { Snippet } from "svelte";
	import type { ClassValue, HTMLAttributes, SvelteHTMLElements } from "svelte/elements";

	export type ImageTrailItemElement = keyof SvelteHTMLElements;

	export interface ImageTrailItemProps extends HTMLAttributes<HTMLElement> {
		children: Snippet;
		as?: ImageTrailItemElement;
		class?: ClassValue;
	}
</script>

<script lang="ts">
	import { cn } from "#lib/utils.js";

	let { children, as = "div", class: className, ...props }: ImageTrailItemProps = $props();
</script>

<svelte:element
	this={as}
	class={cn("image-trail-item absolute top-0 left-0 hidden will-change-transform", className)}
	{...props}
>
	{@render children()}
</svelte:element>

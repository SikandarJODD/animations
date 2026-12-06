<script lang="ts">
	import type { Snippet } from "svelte";
	import * as Frame from "#lib/components/ui/frame/index.js";
	import { Button } from "#lib/components/ui/button/index.js";
	import { cn } from "#lib/utils.js";
	import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";

	interface FancyShowcaseCardProps {
		title: string;
		href: string;
		children?: Snippet;
		class?: string;
		previewClass?: string;
	}

	let {
		title,
		href,
		children,
		class: className,
		previewClass,
	}: FancyShowcaseCardProps = $props();

	let retry = $state(0);
	let updateRetry = () => (retry = (retry + 1) % 6);
</script>

<article class={cn("h-full", className)}>
	<Frame.Root class="h-full w-full rounded-lg border bg-transparent p-0">
		<Frame.Header class="flex shrink-0 flex-row items-center gap-1 border-b px-1 py-1">
			<a
				{href}
				class="focus-visible:ring-ring flex min-w-0 flex-1 items-center justify-between rounded-sm px-2 py-1.5 outline-none focus-visible:ring-2"
			>
				<Frame.Title class="font-figtree truncate font-medium">{title}</Frame.Title>
				<ArrowUpRight class="text-muted-foreground size-4 shrink-0" />
			</a>
			<div class="shrink-0">
				<Button
					onclick={updateRetry}
					class="cursor-pointer rounded-sm shadow-none"
					variant="ghost"
					size="icon-sm"
					aria-label={`Restart ${title} preview`}
					title="Restart preview"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="32"
						height="32"
						viewBox="0 0 24 24"
						class="size-5"
						><path
							fill="currentColor"
							d="M11.896 18a.75.75 0 0 1-.75.75c-3.792 0-6.896-3.005-6.896-6.75s3.104-6.75 6.896-6.75c3.105 0 5.749 2.015 6.605 4.801l.603-1.02a.75.75 0 0 1 1.292.763l-1.63 2.755a.75.75 0 0 1-1.014.272L14.18 11.23a.75.75 0 1 1 .737-1.307l1.472.83c-.574-2.288-2.691-4.003-5.242-4.003C8.149 6.75 5.75 9.117 5.75 12s2.399 5.25 5.396 5.25a.75.75 0 0 1 .75.75"
						/></svg
					>
				</Button>
			</div>
		</Frame.Header>
		<Frame.Panel
			class={cn(
				"min-h-0 flex-1 overflow-hidden rounded-none border-0 bg-transparent p-0 shadow-none before:hidden",
				previewClass
			)}
		>
			{#key retry}
				{@render children?.()}
			{/key}
		</Frame.Panel>
	</Frame.Root>
</article>

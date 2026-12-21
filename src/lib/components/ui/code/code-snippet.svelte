<script lang="ts">
	import Root from "../code-block/code-block.svelte";
	import Actions from "../code-block/code-block-actions.svelte";
	import CopyButton from "../code-block/code-block-copy-button.svelte";
	import HighlightedCode from "./highlighted-code.svelte";
	import CodeBlockOverflow from "./code-block-overflow.svelte";
	import type { CodeBlock as CodeBlockData } from "./types.js";
	import { cn } from "#lib/utils.js";

	let {
		code,
		wrap = false,
		contentClass,
	}: { code: CodeBlockData; wrap?: boolean; contentClass?: string } = $props();
</script>

<div class="w-full">
	<div class="border-border overflow-hidden rounded-lg border">
		{#if code.isExpand}
			<CodeBlockOverflow collapsed={true}>
				<Root class="bg-background rounded-none border-0">
					<Actions class="[[data-slot=code-block]>&]:opacity-100">
						<CopyButton
							value={code.filecode}
							variant="secondary"
							class="text-muted-foreground"
						/>
					</Actions>
					<HighlightedCode
						code={code.filecode}
						lang={code.lang}
						highlight={code.highlight}
						hideLines
						{wrap}
						class={contentClass}
					/>
				</Root>
			</CodeBlockOverflow>
		{:else}
			<Root class="bg-background rounded-none border-0">
				<Actions
					class="[[data-slot=code-block]>&]:end-2 [[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:opacity-100"
				>
					<CopyButton
						value={code.filecode}
						size="icon-md"
						variant="secondary"
						class="text-muted-foreground"
					/>
				</Actions>
				<HighlightedCode
					code={code.filecode}
					lang={code.lang}
					highlight={code.highlight}
					hideLines
					{wrap}
					class={cn("bg-background", contentClass)}
				/>
			</Root>
		{/if}
	</div>
</div>

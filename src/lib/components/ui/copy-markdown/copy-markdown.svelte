<script lang="ts">
	import CopyCheck from "#lib/components/icons/copy-check.svelte";
	import { Button, type ButtonSize } from "#lib/components/ui/button/index.js";
	import { Check, Copy } from "@lucide/svelte";
	import { toast } from "svelte-sonner";

	type Props = {
		llmsTxtUrl: string;
		size?: ButtonSize;
	};

	let { llmsTxtUrl, size = "sm" }: Props = $props();

	let copied = $state(false);

	async function copyMarkdown() {
		try {
			const response = await fetch(llmsTxtUrl);
			if (!response.ok) throw new Error("Failed to fetch markdown content");

			const markdown = await response.text();
			await navigator.clipboard.writeText(markdown);

			copied = true;
			toast.success("Copied to clipboard!");

			setTimeout(() => {
				copied = false;
			}, 2000);
		} catch (error) {
			console.error("Failed to copy markdown:", error);
			toast.error("Failed to copy markdown");
		}
	}
</script>

<Button
	variant="secondary"
	onclick={copyMarkdown}
	class="gap-2 font-normal"
	aria-label="Copy as Markdown"
	{size}
>
	{#if copied}
		<CopyCheck class="size-3.5 text-emerald-500" />
	{:else}
		<Copy class="size-3.5" />
	{/if}
	<span>Copy Page</span>
</Button>

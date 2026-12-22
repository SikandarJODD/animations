<script lang="ts" module>
	const pendingPreviews = new WeakMap<Element, () => void>();
	let observer: IntersectionObserver | undefined;

	function observePreview(element: HTMLElement, load: () => void) {
		if (typeof IntersectionObserver === "undefined") {
			load();
			return;
		}

		const viewportObserver = (observer ??= new IntersectionObserver(
			(entries, currentObserver) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;

					const loadPreview = pendingPreviews.get(entry.target);
					pendingPreviews.delete(entry.target);
					currentObserver.unobserve(entry.target);
					loadPreview?.();
				}
			},
			{ rootMargin: "240px 0px" }
		));

		pendingPreviews.set(element, load);
		viewportObserver.observe(element);

		return () => {
			pendingPreviews.delete(element);
			viewportObserver.unobserve(element);
		};
	}
</script>

<script lang="ts">
	import { Button } from "#lib/components/ui/button/index.js";
	import { PreviewComponent } from "#lib/components/ui/preview-component/index.js";
	import { loadCode, loadPreview, type FlowExample } from "./data";

	let { example }: { example: FlowExample } = $props();
	let preview = $state<ReturnType<typeof loadPreview>>();

	function openPreview() {
		preview = loadPreview(example.file);
	}

	function loadNearViewport(element: HTMLElement) {
		return observePreview(element, openPreview);
	}

	function openCode() {
		const { file, extraFiles } = example;
		return extraFiles?.length
			? Promise.all([file, ...extraFiles].map(loadCode))
			: loadCode(file);
	}
</script>

<PreviewComponent code={openCode} showRetry={Boolean(preview)}>
	{#if preview}
		{#await preview}
			<p class="text-muted-foreground" role="status">Loading preview…</p>
		{:then Demo}
			<Demo />
		{:catch}
			<div class="space-y-3 text-center">
				<p class="text-muted-foreground" role="alert">Could not load the preview.</p>
				<Button variant="outline" onclick={openPreview}>Try again</Button>
			</div>
		{/await}
	{:else}
		<div
			class="pointer-events-none absolute inset-0"
			aria-hidden="true"
			{@attach loadNearViewport}
		></div>
	{/if}
</PreviewComponent>

<script lang="ts">
	import ComponentDocPage from "#lib/components/docs/base/component-doc-page.svelte";
	import { H2, H3, Paragraph } from "#lib/components/docs/markdown/index.js";
	import { additionalExamples, data, examples, loadCode, type FlowExample } from "./data";
	import ExamplePreview from "./example-preview.svelte";
</script>

{#snippet exampleSection(id: string, title: string, items: FlowExample[])}
	<section>
		<H2 {id}>{title}</H2>
		<div class="mt-4 space-y-8">
			{#each items as example (example.file)}
				<div>
					<H3 id={example.name.toLowerCase().replace(/\s+/g, "-")} class="mt-0">
						{example.name}
					</H3>
					{#if example.description}
						<Paragraph>{example.description}</Paragraph>
					{/if}
					<ExamplePreview {example} />
				</div>
			{/each}
		</div>
	</section>
{/snippet}

<ComponentDocPage
	id={data.id}
	title={data.title}
	description={data.description}
	seo={data.seo}
	installPathPrefix="r"
	preview={data.preview}
	previewCode={() => loadCode("basic.svelte")}
	loadManualInstall={() => import("./manual-install").then(({ manual }) => manual)}
	usage={data.usage}
>
	{#snippet examplesContent()}
		{@render exampleSection("examples", "Examples", examples)}
		{@render exampleSection("additional-examples", "Additional Examples", additionalExamples)}
	{/snippet}
</ComponentDocPage>

<script lang="ts">
	import ComponentDocPage from "#lib/components/docs/base/component-doc-page.svelte";
	import { H2, H3, Paragraph } from "#lib/components/docs/markdown/index.js";
	import { CodeFrame } from "#lib/components/ui/code/index.js";
	import { data } from "./data";
</script>

<ComponentDocPage
	id={data.id}
	title={data.title}
	description={data.description}
	seo={data.seo}
	installPathPrefix="f"
	preview={data.preview}
	previewCode={data.previewCode}
	previewClass={data.previewClass}
	installCodeBlocks={data.installBlock?.installCode}
	installPackages={data.installBlock?.packages}
	installFolderStructure={data.installBlock?.folderStructure}
	installTailwindCode={data.installBlock?.tailwind}
	originalDocsUrl={data.originalDocsUrl}
	examples={data.examples}
	propsTables={data.props}
>
	{#snippet usageGuide()}
		<section aria-labelledby="usage">
			<H2 id="usage">Usage</H2>
			{#each data.guide ?? [] as section, step (section.title)}
				<div class="mt-6 space-y-3">
					<H3 id={section.title.toLowerCase().replaceAll(" ", "-")}>
						{step + 1}. {section.title}
					</H3>
					{#each section.paragraphs as paragraph (paragraph)}
						<Paragraph>
							{#each paragraph.split(/(`[^`]+`)/g) as part, index (index)}
								{#if part.startsWith("`")}
									<code
										class="bg-muted text-foreground rounded px-1 py-0.5 font-mono text-sm"
										>{part.slice(1, -1)}</code
									>
								{:else}
									{part}
								{/if}
							{/each}
						</Paragraph>
					{/each}
					{#if section.code}
						<CodeFrame code={section.code} />
					{/if}
				</div>
			{/each}
		</section>
	{/snippet}
</ComponentDocPage>

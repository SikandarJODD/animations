<script lang="ts">
	import ComponentDocPage from "#lib/components/docs/base/component-doc-page.svelte";
	import { CodeSpan, H2, ListItem, UnorderedList } from "#lib/components/docs/markdown/index.js";
	import {
		cssVariables,
		cssVariablesFallback,
		cssVariablesInstruction,
		cssVariablesTitle,
		cssVariablesUsage,
		data,
	} from "./data";
</script>

<ComponentDocPage
	id={data.id}
	title={data.title}
	description={data.description}
	seo={data.seo}
	installPathPrefix="r"
	preview={data.preview}
	previewCode={data.previewCode}
	previewClass={data.previewClass}
	installCodeBlocks={data.installBlock?.installCode}
	installPackages={data.installBlock?.packages}
	installFolderStructure={data.installBlock?.folderStructure}
	installTailwindCode={data.installBlock?.tailwind}
	usage={data.usage}
	examples={data.examples}
	propsTables={data.props}
>
	{#snippet usageGuide()}
		<section>
			<H2 id="css-variables">{cssVariablesTitle}</H2>
			<UnorderedList class="mt-3">
				{#each cssVariables as { name, description } (name)}
					<ListItem><CodeSpan>{name}</CodeSpan> {description}</ListItem>
				{/each}
			</UnorderedList>
			<div class="text-muted-foreground mt-3 leading-relaxed">
				{cssVariablesInstruction} <CodeSpan>{cssVariablesUsage}</CodeSpan>. {cssVariablesFallback}
			</div>
		</section>
	{/snippet}
</ComponentDocPage>

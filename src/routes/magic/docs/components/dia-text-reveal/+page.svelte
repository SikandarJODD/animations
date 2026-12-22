<script lang="ts">
	import { page } from "$app/state";
	import APITable from "#lib/components/docs/base/api-table.svelte";
	import InstallComponent from "#lib/components/docs/base/install-component.svelte";
	import PackageBadges from "#lib/components/docs/base/package-badges.svelte";
	import { CopyPageDropdown } from "#lib/components/docs/copy-page-dropdown/index.js";
	import { H1, H2, H3, Paragraph } from "#lib/components/docs/markdown/index.js";
	import { CSS, TypeScript } from "#lib/components/icons/index.js";
	import * as Code from "#lib/components/ui/code/index.js";
	import { FaviconLink } from "#lib/components/ui/favicon-link/index.js";
	import { PreviewComponent } from "#lib/components/ui/preview-component/index.js";
	import * as Tabs from "#lib/components/ui/tabs/index.js";
	import { seo_config } from "#lib/config/seo.js";
	import SEOComponent from "#lib/seo/seo.svelte";
	import { data } from "./data";
	import { variantDocs } from "./variants";

	const { variants, credit } = variantDocs;
	let selectedVariant = $state("css");
	const activeVariant = $derived(
		variants.find(({ value }) => value === selectedVariant) ?? variants[0]
	);
	const markdownHref = $derived(`${page.url.pathname.replace(/\/$/, "")}/llms.txt`);
	const llmsTxtUrl = $derived(new URL(markdownHref, seo_config.url).href);
</script>

<SEOComponent {...data.seo} />

<div class="space-y-6 md:space-y-8">
	<section>
		<div class="flex flex-col justify-between gap-3 md:flex-row md:items-center md:gap-4">
			<H1 id="introduction">{data.title}</H1>
			<CopyPageDropdown
				componentName={`${data.title} (${activeVariant.label})`}
				{llmsTxtUrl}
				{markdownHref}
			/>
		</div>
		<Paragraph class="mt-3 max-w-2xl">{data.description}</Paragraph>
	</section>

	<Tabs.Root bind:value={selectedVariant} class="gap-4">
		<Tabs.List
			aria-label="Dia Text Reveal implementation"
			class="h-auto gap-1 bg-transparent p-0"
		>
			{#each variants as variant (variant.value)}
				<Tabs.Trigger
					value={variant.value}
					class="hover:bg-muted dark:data-active:bg-muted h-8 flex-none cursor-pointer rounded-full border-none bg-transparent px-3 text-sm shadow-none! transition-none data-active:bg-neutral-200/60"
				>
					{#if variant.value === "css"}
						<CSS aria-hidden="true" />
					{:else}
						<TypeScript aria-hidden="true" />
					{/if}
					{variant.label}
				</Tabs.Trigger>
			{/each}
		</Tabs.List>

		{#each variants as { value, label, description, docs } (value)}
			<Tabs.Content {value} class="min-w-0 space-y-6 md:space-y-8">
				{#if selectedVariant === value}
					{@const Preview = docs.preview}
					{@const usage = docs.usage?.code}

					<section>
						<Paragraph class="max-w-2xl">{description}</Paragraph>
						<PackageBadges packages={docs.installBlock?.packages ?? []} />
						<div class="mt-4">
							<PreviewComponent code={docs.previewCode} showRetry>
								{#if Preview}
									<Preview />
								{/if}
							</PreviewComponent>
						</div>
					</section>

					<section>
						<H2 id="installation">Installation</H2>
						<InstallComponent
							installUrl={`/r/${docs.id}.json`}
							componentLabel={`${data.title} (${label})`}
							codeBlocks={docs.installBlock?.installCode}
							packages={docs.installBlock?.packages}
							folderStructure={docs.installBlock?.folderStructure}
							class="mt-4"
						/>
					</section>

					<section>
						<H2 id="credits">Credits</H2>
						<Paragraph>
							{credit.label}
							<FaviconLink href={credit.url}>{credit.name}</FaviconLink>.
						</Paragraph>
					</section>

					{#if usage}
						<section>
							<H2 id="usage">Usage</H2>
							<div class="mt-4 space-y-4">
								{#each Array.isArray(usage) ? usage : [usage] as block (block)}
									<Code.Frame code={{ ...block, hideLines: true }} />
								{/each}
							</div>
						</section>
					{/if}

					<section>
						<H2 id="examples">Examples</H2>
						<div class="mt-4 space-y-8">
							{#each docs.examples ?? [] as example (example.name)}
								<div>
									<H3
										id={example.name.toLowerCase().replace(/\s+/g, "-")}
										class="mt-0"
									>
										{example.name}
									</H3>
									{#if example.description}
										<Paragraph>{example.description}</Paragraph>
									{/if}
									<PreviewComponent
										code={example.code}
										showRetry={example.showRetry}
									>
										<example.preview />
									</PreviewComponent>
								</div>
							{/each}
						</div>
					</section>

					<section>
						<H2 id="props">Props</H2>
						<div class="mt-3">
							{#each docs.props ?? [] as table (table.name)}
								<APITable data={table} />
							{/each}
						</div>
					</section>
				{/if}
			</Tabs.Content>
		{/each}
	</Tabs.Root>
</div>

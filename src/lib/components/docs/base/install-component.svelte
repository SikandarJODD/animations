<script lang="ts" module>
	import type { CodeBlock } from "#lib/components/ui/code/index.js";

	export type DependencyItem = {
		label: string;
		url: string;
	};

	export type TailwindConfig = {
		code: CodeBlock | undefined;
	};

	export type ManualInstall = {
		dependencies?: DependencyItem[];
		tailwindConfig?: TailwindConfig;
		codeBlocks?: CodeBlock[] | CodeBlock;
		folderStructure?: string;
		packages?: string[];
	};

	export type InstallComponentProps = ManualInstall & {
		installUrl: string;
		componentLabel?: string;
		class?: string;
		loadManual?: () => Promise<ManualInstall>;
	};
</script>

<script lang="ts">
	import { page } from "$app/state";
	import { cn } from "#lib/utils.js";
	import { seo_config } from "#lib/config/seo.js";
	import * as Tabs from "#lib/components/ui/tabs/index.js";
	import { PMCommand } from "#lib/components/ui/pm-command/index.js";
	import Steps from "#lib/components/docs/markdown/steps.svelte";
	import Step from "#lib/components/docs/markdown/step.svelte";
	import * as Code from "#lib/components/ui/code/index.js";
	import Sparkles from "@lucide/svelte/icons/sparkles";
	import AIInstallPanel from "./ai-install-panel.svelte";

	let {
		installUrl,
		componentLabel,
		dependencies = [],
		tailwindConfig,
		codeBlocks = [],
		class: className,
		folderStructure = "",
		packages = [],
		loadManual,
	}: InstallComponentProps = $props();

	const tabTriggerClass =
		"hover:bg-muted dark:data-active:bg-muted h-8 flex-none cursor-pointer rounded-full border-none bg-transparent px-3 text-sm shadow-none! transition-none data-active:bg-neutral-200/60";

	let activeTab = $state("cli");
	let deferredManual = $derived(activeTab === "manual" ? loadManual?.() : undefined);
	let registryUrl = $derived(new URL(installUrl, seo_config.url).href);
	let docsUrl = $derived(
		new URL(`${page.url.pathname.replace(/\/$/, "")}/llms.txt`, seo_config.url).href
	);
	let componentUrl = $derived(new URL(page.url.pathname, seo_config.url).href);
	let componentId = $derived(
		(new URL(registryUrl).pathname.split("/").pop() ?? "").replace(/\.json$/, "")
	);
	let componentName = $derived(
		componentLabel ??
			componentId.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase())
	);
	let aiPrompt = $derived(`Install ${componentName} using the shadcn-svelte CLI.

pnpm dlx shadcn-svelte@latest add ${registryUrl}

Use the project's package manager to run the equivalent command. Keep the registry URL as shown.

Use the installed component where requested. Follow the project's import and styling conventions, verify it renders, and summarize the changes in a few bullets.

For usage examples and more details, see ${docsUrl}`);
	let aiOpenPrompt = $derived(`Review ${componentName}.

Component page:
${componentUrl}

Documentation:
${docsUrl}

Registry URL:
${registryUrl}

Summarize the features, installation, and basic usage for this registry item.`);
</script>

{#snippet manualSteps({
	dependencies = [],
	tailwindConfig,
	codeBlocks,
	folderStructure,
	packages = [],
}: ManualInstall)}
	<Steps class="mb-2">
		{#if packages.length > 0}
			<Step title="Install dependencies">
				<p class="mb-4">Install the required packages for this component:</p>
				<PMCommand command="add" args={packages} />
			</Step>
		{/if}

		{#if dependencies.length > 0}
			<Step title="Install Dependencies">
				<p class="mb-4">Install the following dependencies:</p>
				<ul class="mb-4 list-inside list-disc space-y-1">
					{#each dependencies as dep, index (index)}
						<li>
							<a
								href={dep.url}
								target="_blank"
								rel="noopener noreferrer"
								class="text-primary hover:underline"
							>
								{dep.label}
							</a>
						</li>
					{/each}
				</ul>
			</Step>
		{/if}

		{#if codeBlocks}
			<Step title="Copy the Source Code" titleBaseClass="mb-0">
				<p class="mb-4 text-sm">Copy and paste the following code into your project:</p>
				<div class="space-y-4">
					{#if Array.isArray(codeBlocks)}
						{#each codeBlocks as codeBlock, index (index)}
							<Code.File code={codeBlock} />
						{/each}
					{:else}
						<Code.File code={codeBlocks} />
					{/if}
				</div>
			</Step>
		{/if}

		<!-- Tailwind CSS Configuration -->
		{#if tailwindConfig?.code}
			<Step title="Add Tailwind CSS">
				<p class="mb-4">
					Add the following to your <code class="bg-muted rounded px-1.5 py-0.5 text-sm"
						>routes/layout.css</code
					> file:
				</p>
				<Code.File code={tailwindConfig.code} />
			</Step>
		{/if}

		<!-- Folder Structure -->

		{#if folderStructure}
			<!-- <H3 id="folder-structure">Folder Structure</H3> -->
			<Step title="Folder Structure">
				<Code.File
					code={{
						filename: "Folder Structure",
						filecode: folderStructure,
						lang: "bash",
						hideLines: true,
					}}
				/>
			</Step>
		{/if}
	</Steps>
{/snippet}

<div class={cn("w-full", className)}>
	<Tabs.Root bind:value={activeTab}>
		<Tabs.List class="h-auto gap-1 bg-transparent p-0">
			<Tabs.Trigger value="cli" class={cn(tabTriggerClass, "px-4")}>CLI</Tabs.Trigger>
			<Tabs.Trigger value="manual" class={cn(tabTriggerClass, "px-4")}>Manual</Tabs.Trigger>
			<Tabs.Trigger value="ai" class={cn(tabTriggerClass, "group px-3.5")}>
				<Sparkles class={cn("size-3.5")} />
				<span
					class={cn(
						activeTab !== "ai" &&
							"shimmer dark:shimmer-color-sky-400 shimmer-color-orange-400 group-hover:shimmer-none"
					)}>AI Prompt</span
				>
			</Tabs.Trigger>
		</Tabs.List>

		<Tabs.Content value="cli" class="mt-0">
			<PMCommand
				command="execute"
				args={["shadcn-svelte@latest", "add", registryUrl]}
				installComponent={componentId}
			/>
		</Tabs.Content>

		<Tabs.Content value="manual" class="mt-2" data-toc-ignore="true">
			{#if deferredManual}
				{#await deferredManual}
					<p class="text-muted-foreground py-4" role="status">
						Loading manual installation…
					</p>
				{:then manual}
					{@render manualSteps(manual)}
				{:catch}
					<p class="text-muted-foreground py-4" role="alert">
						Could not load manual installation.
					</p>
				{/await}
			{:else if !loadManual}
				{@render manualSteps({
					dependencies,
					tailwindConfig,
					codeBlocks,
					folderStructure,
					packages,
				})}
			{/if}
		</Tabs.Content>

		<Tabs.Content value="ai" class="mt-4" data-toc-ignore="true">
			<AIInstallPanel prompt={aiPrompt} openPrompt={aiOpenPrompt} />
		</Tabs.Content>
	</Tabs.Root>
</div>

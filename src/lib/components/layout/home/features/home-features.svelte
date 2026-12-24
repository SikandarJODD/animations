<script lang="ts">
	import { Button } from "#lib/components/ui/button/index.js";
	import ChevronRight from "@lucide/svelte/icons/chevron-right";
	import FileCode from "@lucide/svelte/icons/file-code";
	import Play from "@lucide/svelte/icons/play";
	import Sparkles from "@lucide/svelte/icons/sparkles";
	import Terminal from "@lucide/svelte/icons/terminal";
	import CollectionsIllustration from "./collections-illustration.svelte";

	const features = [
		{
			title: "Component docs",
			description:
				"Try live previews and find code examples, feature details, and usage notes.",
			icon: Play,
		},
		{
			title: "CLI or manual install",
			description:
				"Install any component with the shadcn-svelte CLI, or follow the manual steps in the docs.",
			icon: Terminal,
		},
		{
			title: "Editable source",
			description: "Change the styles and motion in your own code.",
			icon: FileCode,
		},
		{
			title: "AI editor skills",
			description: "Give Codex and Claude Code the docs and install commands.",
			icon: Sparkles,
		},
	];
</script>

<section aria-labelledby="home-features-heading" class="bg-background overflow-hidden py-24">
	<div class="mx-auto w-full max-w-5xl px-6">
		<div class="grid items-center gap-6 pb-12 md:grid-cols-2">
			<CollectionsIllustration />
			<div class="max-w-md">
				<h2
					id="home-features-heading"
					class="text-foreground text-4xl font-semibold tracking-tight text-balance"
				>
					Free, open-source Svelte 5 animation components
				</h2>
				<p class="text-muted-foreground mt-6 text-lg text-balance">
					Build connected diagrams with
					<a
						href="/magic/docs/components/flow"
						class="text-foreground underline underline-offset-4">Flow</a
					>
					or add a hover effect with
					<a href="/spell/tilt-card" class="text-foreground underline underline-offset-4"
						>Tilt Card</a
					>. Copy the source and tweak it in your app.
				</p>
				<Button href="#showcase" class="mt-8 rounded-full px-4" variant="outline">
					Browse components
					<ChevronRight class="size-4 opacity-50" aria-hidden="true" />
				</Button>
			</div>
		</div>

		<div class="grid grid-cols-2 gap-x-3 gap-y-6 border-t pt-12 sm:gap-6 lg:grid-cols-4">
			{#each features as { title, description, icon: Icon } (title)}
				<div class="space-y-2">
					<div class="flex items-center gap-2">
						<Icon class="size-4 shrink-0" aria-hidden="true" />
						<h3 class="text-sm font-medium">{title}</h3>
					</div>
					<p class="text-muted-foreground text-sm">{description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

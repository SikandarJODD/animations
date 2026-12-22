<script lang="ts">
	import { MiddleTruncation } from "#lib/components/chan/middle-truncation/index.js";
	import BrokenCircle from "#lib/components/icons/broken-circle.svelte";
	import CopyCheck from "#lib/components/icons/copy-check.svelte";
	import Badge from "#lib/components/spell/badge/badge.svelte";
	import Button from "#lib/components/ui/button/button.svelte";
	import * as Command from "#lib/components/ui/command/index.js";
	import * as Kbd from "#lib/components/ui/kbd/index.js";
	import { seo_config } from "#lib/config/seo.js";
	import { cmdOrCtrl } from "#lib/hooks/is-mac.js";
	import { UseClipboard } from "#lib/hooks/use-clipboard.svelte.js";
	import { cn } from "#lib/utils.js";
	import { event } from "onedollarstats";
	import { slide } from "svelte/transition";
	import {
		fancyUIComponents,
		magicUISidebarGroups,
		spellUIComponents,
		type FancyComponent,
		type SpellComponent,
	} from "../registry";

	let open = $state(false);
	let selectedValue = $state("");
	let copiedCommand = $state("");
	const clipboard = new UseClipboard({ delay: 1500 });

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
			e.preventDefault();
			open = !open;
		}

		if (!open || !installCommand || e.key !== "c" || !(e.metaKey || e.ctrlKey)) return;

		const target = e.target;
		if (
			((target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) &&
				target.selectionStart !== target.selectionEnd) ||
			window.getSelection()?.toString()
		) {
			return;
		}

		e.preventDefault();
		if (!e.repeat) void copyInstallCommand();
	}

	type SearchDoc = {
		id: string;
		name: string;
		href: string;
	};

	let docs: SearchDoc[] = [
		{
			id: "magic-overview",
			name: "Svelte Magic UI",
			href: "/magic",
		},
		{
			id: "magic-installation",
			name: "Magic UI Installation",
			href: "/magic/docs/installation",
		},
		{
			id: "spell-overview",
			name: "Svelte Spell UI",
			href: "/spell",
		},
		{
			id: "fancy-overview",
			name: "Svelte Fancy Components",
			href: "/fancy",
		},
		// {
		// 	id: "fancy-overview",
		// 	name: "Fancy Components Overview",
		// 	href: "/fancy",
		// },
		// {
		// 	id: "fancy-introduction",
		// 	name: "Fancy Components Introduction",
		// 	href: "/fancy/introduction",
		// },
	];

	const spellComponents: SpellComponent[] = spellUIComponents.filter(
		(component) => component.category !== "Getting Started" && component.id !== "introduction"
	);

	const fancyComponents: FancyComponent[] = fancyUIComponents.filter(
		(component) => component.category !== "Getting Started" && component.id !== "introduction"
	);

	const installTargets = new Map(
		(
			[
				["r", "", magicUISidebarGroups.flatMap((group) => group.items)],
				["s", "spell", spellComponents],
				["f", "fancy", fancyComponents],
			] as const
		).flatMap(([prefix, suffix, components]) =>
			components.map(
				({ id, href }) =>
					[id + suffix, { id, href, registryPath: `/${prefix}/${id}.json` }] as const
			)
		)
	);

	const selectedComponent = $derived(installTargets.get(selectedValue));
	const installCommand = $derived(
		selectedComponent
			? `pnpm dlx shadcn-svelte@latest add ${new URL(selectedComponent.registryPath, seo_config.url).href}`
			: ""
	);
	const copyStatus = $derived(copiedCommand === installCommand ? clipboard.status : undefined);

	async function copyInstallCommand() {
		const componentId = selectedComponent?.id;
		const command = installCommand;
		if (!componentId || !command) return;

		copiedCommand = command;
		if ((await clipboard.copy(command)) === "success") {
			void event(`install: ${componentId}`);
		}
	}

	function handleFooterKeydown(e: KeyboardEvent) {
		// Keep Enter on a focused footer control from activating the selected result.
		if (e.key === "Enter") e.stopPropagation();
	}

	import { MediaQuery } from "svelte/reactivity";

	const large = new MediaQuery("min-width: 800px");
</script>

<svelte:document onkeydown={handleKeydown} />

<div class="text-muted-foreground text-sm">
	<Button
		variant="secondary"
		size={large.current ? "default" : "icon-sm"}
		class={cn(
			large.current
				? "bg-muted/80 dark:bg-muted/60 flex justify-between rounded-full px-2 md:min-w-50"
				: "rounded-full"
		)}
		onclick={() => (open = true)}
	>
		{#if large.current}
			<span class="text-muted-foreground pl-1 text-xs md:block"> Search Components </span>

			<Kbd.Group class="gap-1 md:flex">
				{#if cmdOrCtrl}
					<Kbd.Root>⌘</Kbd.Root>
				{:else}
					<Kbd.Root>Ctrl</Kbd.Root>
				{/if}
				<Kbd.Root>K</Kbd.Root>
			</Kbd.Group>
		{:else}
			<span>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="128"
					height="128"
					viewBox="0 0 24 24"
					fill="none"
					xmlns:xlink="http://www.w3.org/1999/xlink"
					role="img"
					color="currentColor"
				>
					<path
						d="M18.5016 18.5L21 21M20 14.5C20 11.4624 17.5376 9 14.5 9C11.4624 9 9 11.4624 9 14.5C9 17.5376 11.4624 20 14.5 20C17.5376 20 20 17.5376 20 14.5Z"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
						stroke-linejoin="round"
					></path>
					<path
						d="M10 3H14M3 10V14M6.5 21C4.567 21 3 19.433 3 17.5M17.5 3C19.433 3 21 4.567 21 6.5M3 6.5C3 4.567 4.567 3 6.5 3"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
						stroke-linejoin="round"
					></path>
				</svg>
			</span>
		{/if}
	</Button>
</div>

<Command.Dialog bind:open bind:value={selectedValue} class="-translate-y-30">
	<div class="px-1 pt-1">
		<Command.Input placeholder="Search components, documentation..." />
	</div>
	<Command.List class="px-1 pt-1">
		<Command.Empty>No results found.</Command.Empty>
		<Command.Group heading="Documentation">
			{#each docs as doc (doc.id)}
				<Command.LinkItem value={doc.id} onclick={() => (open = false)} href={doc.href}>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						role="img"
						color="currentColor"
					>
						<path
							d="M17.5055 2.01874C12.8289 2.83455 12 7.5 12 7.5V22C12 22 12.8867 17.1272 18.0004 16.5588C18.5493 16.4978 19 16.0576 19 15.5058V3.39309C19 2.5654 18.3216 1.87638 17.5055 2.01874Z"
							stroke="currentColor"
							stroke-width="1.5"
							stroke-linecap="round"
							stroke-linejoin="round"
						></path>
						<path
							d="M5.33333 5.00001C7.79379 4.99657 10.1685 5.88709 12 7.5V22C10.1685 20.3871 7.79379 19.4966 5.33333 19.5C3.77132 19.5 2.99032 19.5 2.64526 19.2792C2.4381 19.1466 2.35346 19.0619 2.22086 18.8547C2 18.5097 2 17.8941 2 16.6629V8.40322C2 6.97543 2 6.26154 2.54874 5.68286C3.09748 5.10418 3.65923 5.07432 4.78272 5.0146C4.965 5.00491 5.14858 5.00001 5.33333 5.00001Z"
							stroke="currentColor"
							stroke-width="1.5"
							stroke-linecap="round"
							stroke-linejoin="round"
						></path>
						<path
							d="M12 22.001C13.8315 20.3881 16.2062 19.4976 18.6667 19.501C20.2287 19.501 21.0097 19.501 21.3547 19.2802C21.5619 19.1476 21.6465 19.0629 21.7791 18.8558C22 18.5107 22 17.8951 22 16.6639V8.40424C22 6.97645 22 6.26256 21.4513 5.68388C20.9025 5.1052 20.1235 5.05972 19 5"
							stroke="currentColor"
							stroke-width="1.5"
							stroke-linecap="round"
							stroke-linejoin="round"
						></path>
					</svg>
					{doc.name}</Command.LinkItem
				>
			{/each}
		</Command.Group>
		{#each magicUISidebarGroups as group (group.title)}
			<Command.Group heading={group.title}>
				{#each group.items as component (component.id)}
					<Command.LinkItem
						value={component.id}
						onclick={() => (open = false)}
						href={component.href}
					>
						<BrokenCircle />
						{component.name}
					</Command.LinkItem>
				{/each}
			</Command.Group>
		{/each}
		<Command.Group heading="Spell UI">
			{#each spellComponents as component (component.id)}
				<Command.LinkItem
					value={component.id + "spell"}
					onclick={() => (open = false)}
					href={component.href}
					class="justify-between gap-3"
				>
					<span class="flex items-center gap-2">
						<BrokenCircle />
						<span>{component.name}</span>
					</span>
					<Badge variant="secondary" class="rounded-full">Spell</Badge>
				</Command.LinkItem>
			{/each}
		</Command.Group>
		<Command.Group heading="Fancy Components">
			{#each fancyComponents as component (component.id)}
				<Command.LinkItem
					value={component.id + "fancy"}
					onclick={() => (open = false)}
					href={component.href}
					class="justify-between gap-3"
				>
					<span class="flex items-center gap-2">
						<BrokenCircle />
						<span>{component.name}</span>
					</span>
					<Badge variant="fuchsia" class="rounded-full">Fancy</Badge>
				</Command.LinkItem>
			{/each}
		</Command.Group>
	</Command.List>
	{#if selectedComponent}
		<div
			class="bg-muted/30 text-muted-foreground flex items-center gap-2 rounded-b-lg border-t px-3 pt-2 pb-2 text-xs"
		>
			<a
				href={selectedComponent.href}
				onclick={() => (open = false)}
				onkeydown={handleFooterKeydown}
				class="hover:text-foreground flex shrink-0 items-center gap-1.5 rounded-sm"
			>
				<Kbd.Root aria-hidden="true">↵</Kbd.Root>
				Go to page
			</a>
			<button
				type="button"
				onclick={copyInstallCommand}
				onkeydown={handleFooterKeydown}
				aria-label="Copy installation command"
				class="hover:text-foreground flex min-w-0 flex-1 items-center gap-1.5 border-l pl-2 text-left"
			>
				<Kbd.Group class="shrink-0 gap-1" aria-hidden="true">
					<Kbd.Root>{cmdOrCtrl}</Kbd.Root>
					<Kbd.Root>C</Kbd.Root>
				</Kbd.Group>
				<code class="min-w-0 flex-1">
					<MiddleTruncation text={installCommand} minEnd={8} ellipsis="…" />
				</code>
			</button>
			{#if copyStatus}
				<span
					in:slide={{ axis: "x", duration: 180 }}
					out:slide={{ axis: "x", duration: 150 }}
					role="status"
					class={copyStatus
						? "flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-50 py-0.5 pr-2 pl-0.5 text-xs text-emerald-500 dark:bg-emerald-800/10"
						: "sr-only"}
				>
					{#if copyStatus === "success"}
						<CopyCheck class="size-3.5 shrink-0 text-emerald-500" />
						Copied
					{:else if copyStatus === "failure"}
						Copy failed
					{/if}
				</span>
			{/if}
		</div>
	{/if}
</Command.Dialog>

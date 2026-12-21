<script lang="ts">
	import { page } from "$app/state";
	import "./layout.css";
	import favicon from "#lib/assets/favicon.svg";
	import { Header } from "#lib/components/main/header/index.js";
	import { ModeWatcher, toggleMode } from "mode-watcher";
	import { configure } from "onedollarstats";
	import { activeElement, PressedKeys } from "runed";
	import { onMount } from "svelte";

	let { children } = $props();

	onMount(() => {
		configure({
			collectorUrl: "https://collector.onedollarstats.com/events",
			hostname: "https://sv-animations.vercel.app",
			autocollect: true,
			// devmode: true,
		});
	});

	let keys = new PressedKeys();
	keys.onKeys(["d"], () => {
		if (
			activeElement.current?.localName !== "input" &&
			activeElement.current?.localName !== "textarea"
		) {
			toggleMode();
		}
	});
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<ModeWatcher defaultMode="system" />

<main class="w-full">
	{#if page.url.pathname !== "/demo" && page.url.pathname !== "/coreload-preview"}
		<Header />
	{/if}
	{@render children()}
</main>

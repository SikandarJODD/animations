<script lang="ts">
	import { page } from "$app/state";
	import "./layout.css";
	import { Header } from "#lib/components/main/header/index.js";
	import { ModeWatcher, toggleMode } from "mode-watcher";
	import { configure } from "onedollarstats";
	import { activeElement, PressedKeys } from "runed";
	import { onMount } from "svelte";

	let { children } = $props();

	onMount(() => configure());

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

<ModeWatcher defaultMode="system" />

<main class="w-full">
	{#if page.url.pathname !== "/demo"}
		<Header />
	{/if}
	{@render children()}
</main>

import type { Component } from "svelte";
import December26_26 from "./content/december-26-26.svelte";
import December19_26 from "./content/december-19-26.svelte";
import December6_26 from "./content/december-6-26.svelte";
import November13_26 from "./content/november-13-26.svelte";
import August23_26 from "./content/August23-26.svelte";
import June15_26 from "./content/June15-26.svelte";
import May12_26 from "./content/May12-26.svelte";
import May11_26 from "./content/May11-26.svelte";
import May2_26 from "./content/May2-26.svelte";
import April21_26 from "./content/April21-26.svelte";
import April18_26 from "./content/April18-26.svelte";

export type ChangelogEntry = {
	id: string;
	component: Component;
};

export const changelogEntries: ChangelogEntry[] = [
	{
		id: "2026-12-26",
		component: December26_26,
	},
	{
		id: "2026-12-19",
		component: December19_26,
	},
	{
		id: "2026-12-06",
		component: December6_26,
	},
	{
		id: "2026-11-13",
		component: November13_26,
	},
	{
		id: "2026-08-23",
		component: August23_26,
	},
	{
		id: "2026-06-15",
		component: June15_26,
	},
	{
		id: "2026-05-12",
		component: May12_26,
	},
	{
		id: "2026-05-11",
		component: May11_26,
	},
	{
		id: "2026-05-02",
		component: May2_26,
	},
	{
		id: "2026-04-21",
		component: April21_26,
	},
	{
		id: "2026-04-18",
		component: April18_26,
	},
];

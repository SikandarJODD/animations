import { seo_config } from "#lib/config/seo.js";
import type { Component } from "svelte";
import type { ComponentDoc, ComponentMeta } from "#lib/types/structure.js";
import type { SEO } from "#lib/types/seo.js";
import Basic from "./examples/basic.svelte";

export type FlowExample = {
	name: string;
	file: string;
	description?: string;
	extraFiles?: string[];
};

const previews = import.meta.glob<Component>("./examples/**/*.svelte", { import: "default" });
const sources = import.meta.glob<string>("./examples/**/*.svelte", {
	query: "?raw",
	import: "default",
});

export function loadPreview(file: string) {
	return previews[`./examples/${file}`]();
}

export function loadCode(file: string) {
	return sources[`./examples/${file}`]().then((filecode) => ({
		filename: file.split("/").pop() ?? file,
		filecode,
		lang: "svelte" as const,
		hideLines: true,
	}));
}

export const meta: ComponentMeta = {
	id: "flow",
	title: "Flow",
	description:
		"A group of components for building directed flow diagrams with nodes and connectors. Inspired by Kumo UI.",
	category: "magic",
};

const seo: SEO = {
	title: "Flow Diagram Component for Svelte 5",
	description:
		"Build directed flow diagrams in Svelte 5 with connected nodes, parallel branches, and horizontal or vertical layouts.",
	images: [
		{
			url: `${seo_config.url}/og/flow.png`,
			width: 1200,
			height: 630,
			alt: "Flow diagram with a start node, two parallel branches, and an end node",
		},
	],
	keywords: ["Svelte", "Flow", "Flow Diagram", "Svelte Kumo UI", "Diagram"],
};

export const data: ComponentDoc = {
	...meta,
	preview: Basic,
	usage: {
		code: {
			filename: "usage.svelte",
			filecode: `<script lang="ts">
	import * as Flow from "#lib/components/magic/flow/index.js";
</script>

<Flow.Root>
	<Flow.Node>Start</Flow.Node>
	<Flow.Parallel>
		<Flow.Node>Branch A</Flow.Node>
		<Flow.Node>Branch B</Flow.Node>
	</Flow.Parallel>
	<Flow.Node>End</Flow.Node>
</Flow.Root>`,
			lang: "svelte",
		},
	},
	seo,
};

export const examples: FlowExample[] = [
	{
		name: "Sequential Flow",
		file: "simple.svelte",
	},
	{
		name: "Parallel Branches",
		file: "parallel-branches.svelte",
	},
	{
		name: "Vertical Orientation",
		file: "vertical.svelte",
	},
	{
		name: "Custom Node Styling",
		file: "custom-node-styling.svelte",
	},
	{
		name: "Centered Alignment",
		file: "centered-alignment.svelte",
	},
	{
		name: "Complex Flow",
		file: "complex-flow.svelte",
	},
	{
		name: "Custom Anchor Points",
		file: "custom-anchor-points.svelte",
	},
	{
		name: "Panning Large Diagrams",
		file: "panning-large-diagrams.svelte",
	},
	{
		name: "Disabled Nodes",
		file: "disabled-nodes.svelte",
	},
	{
		name: "Parallel Node Alignment",
		file: "parallel-node-adjustment.svelte",
	},
	{
		name: "Nested Node Lists in Parallel",
		file: "nested-node-list.svelte",
	},
	{
		name: "Vertical Parallel",
		file: "vertical-parallel.svelte",
	},
];

export const additionalExamples: FlowExample[] = [
	{
		name: "Junction Markers",
		description: "Compare square junction markers with connectors that have no markers.",
		file: "junction-markers.svelte",
	},
	{
		name: "Overflow Detection",
		description: "Detect horizontal and vertical canvas overflow as the diagram changes size.",
		file: "overflow-detection.svelte",
	},
	{
		name: "Parallel Start vs End Alignment",
		description: "Compare start-aligned and end-aligned nodes inside parallel branches.",
		file: "parallel-alignment-comparison.svelte",
	},
	{
		name: "Responsive Orientation Toggle",
		description: "Switch a flow between horizontal and vertical orientations at runtime.",
		file: "responsive-orientation-toggle.svelte",
	},
	{
		name: "Dynamically Adding and Removing Nodes",
		description: "Add and remove keyed flow nodes while keeping their connectors in sync.",
		file: "dynamic-nodes.svelte",
	},
	{
		name: "Interactive Custom Nodes",
		description: "Build selectable workflow nodes as a reusable component.",
		file: "interactive-custom-nodes/interactive-custom-nodes.svelte",
		extraFiles: ["interactive-custom-nodes/interactive-flow-node.svelte"],
	},
];

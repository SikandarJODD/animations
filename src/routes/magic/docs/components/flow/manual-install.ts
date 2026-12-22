import ConnectorsSvelteRaw from "#lib/components/magic/flow/connectors.svelte?raw";
import ConnectorsTsRaw from "#lib/components/magic/flow/connectors.ts?raw";
import DescendantsSvelteTsRaw from "#lib/components/magic/flow/descendants.svelte.ts?raw";
import DiagramContextSvelteTsRaw from "#lib/components/magic/flow/diagram-context.svelte.ts?raw";
import FlowAnchorSvelteRaw from "#lib/components/magic/flow/flow-anchor.svelte?raw";
import FlowNodeListSvelteRaw from "#lib/components/magic/flow/flow-node-list.svelte?raw";
import FlowNodeSvelteRaw from "#lib/components/magic/flow/flow-node.svelte?raw";
import FlowParallelSvelteRaw from "#lib/components/magic/flow/flow-parallel.svelte?raw";
import FlowRootSvelteRaw from "#lib/components/magic/flow/flow-root.svelte?raw";
import IndexTsRaw from "#lib/components/magic/flow/index.ts?raw";
import NodeContextSvelteTsRaw from "#lib/components/magic/flow/node-context.svelte.ts?raw";
import RenderPropsTsRaw from "#lib/components/magic/flow/render-props.ts?raw";
import TypesTsRaw from "#lib/components/magic/flow/types.ts?raw";
import KumoCssRaw from "#lib/styles/kumo.css?raw";
import type { ManualInstall } from "#lib/components/docs/base/install-component.svelte";

export const manual: ManualInstall = {
	packages: ["motion-sv", "runed"],
	codeBlocks: [
		{
			filename: "connectors.svelte",
			filecode: ConnectorsSvelteRaw,
			lang: "svelte",
			isExpand: true,
		},
		{ filename: "connectors.ts", filecode: ConnectorsTsRaw, lang: "typescript" },
		{ filename: "descendants.svelte.ts", filecode: DescendantsSvelteTsRaw, lang: "typescript" },
		{
			filename: "diagram-context.svelte.ts",
			filecode: DiagramContextSvelteTsRaw,
			lang: "typescript",
		},
		{ filename: "flow-anchor.svelte", filecode: FlowAnchorSvelteRaw, lang: "svelte" },
		{ filename: "flow-node-list.svelte", filecode: FlowNodeListSvelteRaw, lang: "svelte" },
		{ filename: "flow-node.svelte", filecode: FlowNodeSvelteRaw, lang: "svelte" },
		{ filename: "flow-parallel.svelte", filecode: FlowParallelSvelteRaw, lang: "svelte" },
		{ filename: "flow-root.svelte", filecode: FlowRootSvelteRaw, lang: "svelte" },
		{ filename: "index.ts", filecode: IndexTsRaw, lang: "typescript" },
		{
			filename: "node-context.svelte.ts",
			filecode: NodeContextSvelteTsRaw,
			lang: "typescript",
		},
		{ filename: "render-props.ts", filecode: RenderPropsTsRaw, lang: "typescript" },
		{ filename: "types.ts", filecode: TypesTsRaw, lang: "typescript" },
	],
	tailwindConfig: {
		code: { filename: "src/lib/styles/kumo.css", filecode: KumoCssRaw, lang: "css" },
	},
	folderStructure: `src/
└── lib/
    └── components/
        └── magic/
            └── flow/
                ├── connectors.svelte
                ├── connectors.ts
                ├── descendants.svelte.ts
				├── diagram-context.svelte.ts
				├── flow-anchor.svelte
				├── flow-node-list.svelte
				├── flow-node.svelte
				├── flow-parallel.svelte
				├── flow-root.svelte
				├── node-context.svelte.ts
				├── render-props.ts
				├── types.ts
                └── index.ts`,
};

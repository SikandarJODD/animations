# Flow

Flow is a set of Svelte 5 components for laying out directed diagrams with sequential steps, parallel branches, and automatic connectors. Use it for workflows, pipelines, or process diagrams where the order follows the component tree.

## Installation

Run the shadcn-svelte CLI from an initialized project. Use your project's package manager to run the equivalent command.

```bash
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/r/flow.json
```

The registry supplies Flow's files, theme variables, and dependencies (`motion-sv` and `runed`). The examples below use the default `$lib/components` alias. Use the path printed by the CLI if your project installs components elsewhere.

## Usage

```svelte
<script lang="ts">
  import * as Flow from "$lib/components/magic/flow/index.js";
</script>

<Flow.Root junctionMarker="none">
  <Flow.Node>Start</Flow.Node>
  <Flow.Parallel>
    <Flow.Node>Validate input</Flow.Node>
    <Flow.Node>Check permissions</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>Publish</Flow.Node>
</Flow.Root>
```

## Configuration

- `Flow.Root` defaults to `orientation="horizontal"`. Set `orientation="vertical"` for a top-to-bottom diagram and `align="center"` to center the main axis.
- `Flow.Root` uses square branch junctions by default. Set `junctionMarker="none"` to hide the markers.
- `Flow.Node` accepts `id`, `disabled`, and `class`. Use stable keys when adding or removing nodes with an each block.
- `Flow.Parallel` groups branches and accepts `align="start"` or `align="end"`. Use `Flow.List` for multiple sequential steps within a branch.
- Put `Flow.Anchor` inside a node to supply a custom connector attachment point. Its `type` can be `"start"` or `"end"`.
- For large diagrams, `Flow.Root` supports pointer panning on overflow with its default `canvas={true}`. Use `onOverflowChange` to receive the horizontal and vertical overflow flags.

## Examples and discovery

- [Flow docs and live examples](https://sv-animations.vercel.app/magic/docs/components/flow) cover vertical layouts, nested branches, custom anchors, overflow, and dynamic nodes.
- [Flow registry item](https://sv-animations.vercel.app/r/flow.json) contains the installable source.
- [component-manifest.json](https://sv-animations.vercel.app/component-manifest.json) is the discovery index for Flow and other Svelte Animations components.

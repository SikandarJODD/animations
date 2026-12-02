# Underline Animation

Three small Svelte components for animated text underlines: a center reveal, a left/right sweep that exits, and a left/right sweep that returns.

## Installation

```bash
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/underline-animation.json
```

## Usage

```svelte
<script lang="ts">
  import {
    CenterUnderline,
    ComesInGoesOutUnderline,
    GoesOutComesInUnderline,
  } from "#lib/components/fancy/underline-animation/index.js";
</script>

<CenterUnderline as="a" href="/about">Center underline</CenterUnderline>
<ComesInGoesOutUnderline direction="left">Comes in, goes out</ComesInGoesOutUnderline>
<GoesOutComesInUnderline direction="right">Goes out, comes in</GoesOutComesInUnderline>
```

All variants accept `children`, `as`, `class`, `transition`, `underlineHeightRatio`, and `underlinePaddingRatio`. The two directional variants also accept `direction: "left" | "right"`.

## Components

- `CenterUnderline`: reveals the underline from the center on hover.
- `ComesInGoesOutUnderline`: sweeps in, then sweeps out on hover.
- `GoesOutComesInUnderline`: sweeps out, then returns on hover.

## Original documentation

[Read the Fancy Components documentation](https://www.fancycomponents.dev/docs/components/text/underline-animation)

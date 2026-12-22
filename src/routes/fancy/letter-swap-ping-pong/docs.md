# Letter Swap Ping Pong

Swap letters vertically on hover, then return them to their original positions when the pointer leaves.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/letter-swap-ping-pong.json
npm install motion-sv runed

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/letter-swap-ping-pong.json
yarn add motion-sv runed

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/letter-swap-ping-pong.json
pnpm add motion-sv runed

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/letter-swap-ping-pong.json
bun add motion-sv runed
```

## Preview

```svelte

```

## Examples

### 1. Default Example

```svelte

```

## Usage

```svelte
<script lang="ts">
  import { LetterSwapPingPong } from "#lib/components/fancy/letter-swap-ping-pong/index.js";
</script>

<LetterSwapPingPong label="Explore" staggerFrom="center" />
```

## Props

| Prop              | Type                                      | Default    | Description                                         |
| ----------------- | ----------------------------------------- | ---------- | --------------------------------------------------- |
| `label`           | `string`                                  | `required` | Text split into individually animated letters.      |
| `reverse`         | `boolean`                                 | `true`     | Reverses the vertical direction of the letter swap. |
| `transition`      | `AnimationOptions`                        | `-`        | Motion transition used for both letter layers.      |
| `staggerDuration` | `number`                                  | `0.03`     | Delay in seconds between consecutive letters.       |
| `staggerFrom`     | `"first" \| "last" \| "center" \| number` | `"first"`  | Letter or position from which the stagger begins.   |
| `class`           | `ClassValue`                              | `-`        | Classes merged onto the outer span.                 |

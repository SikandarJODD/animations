# Random Letter Swap Ping Pong

Swap letters vertically in a randomized order on hover and restore them in the same shuffled sequence.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/random-letter-swap-ping-pong.json
npm install motion-sv runed

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/random-letter-swap-ping-pong.json
yarn add motion-sv runed

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/random-letter-swap-ping-pong.json
pnpm add motion-sv runed

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/random-letter-swap-ping-pong.json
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
  import { RandomLetterSwapPingPong } from "#lib/components/fancy/random-letter-swap-ping-pong/index.js";
</script>

<RandomLetterSwapPingPong label="Discover" staggerDuration={0.025} />
```

## Props

| Prop              | Type               | Default    | Description                                             |
| ----------------- | ------------------ | ---------- | ------------------------------------------------------- |
| `label`           | `string`           | `required` | Text split into individually animated letters.          |
| `reverse`         | `boolean`          | `true`     | Reverses the vertical direction of the letter swap.     |
| `transition`      | `AnimationOptions` | `-`        | Motion transition used for both letter layers.          |
| `staggerDuration` | `number`           | `0.02`     | Delay in seconds between letters in the shuffled order. |
| `class`           | `ClassValue`       | `-`        | Classes merged onto the outer span.                     |

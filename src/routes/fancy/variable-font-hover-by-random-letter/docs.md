# Variable Font Hover By Random Letter

A text component that animates the font variation settings of letters in a random order. Works only with variable fonts.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/variable-font-hover-by-random-letter.json
npm install motion-sv runed

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/variable-font-hover-by-random-letter.json
yarn add motion-sv runed

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/variable-font-hover-by-random-letter.json
pnpm add motion-sv runed

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/variable-font-hover-by-random-letter.json
bun add motion-sv runed
```

## Preview

```svelte
<script lang="ts">
  import { VariableFontHoverByRandomLetter } from "#lib/components/fancy/variable-font-hover-by-random-letter/index.js";
</script>

<div
  class="h-dvh w-dvw items-center justify-center rounded-lg bg-white bg-linear-to-br p-24 font-sans text-[#1f464d]"
>
  <div class="flex h-full w-full items-center justify-center">
    <VariableFontHoverByRandomLetter
      label="Let's Go!"
      staggerDuration={0.03}
      class="flex cursor-pointer items-center justify-center rounded-full px-8 py-5 align-text-top text-4xl sm:text-5xl md:text-7xl"
      fromFontVariationSettings="'wght' 400, 'slnt' 0"
      toFontVariationSettings="'wght' 900, 'slnt' 0"
    />
  </div>
</div>
```

## Examples

### 1. Default Example

```svelte
<script lang="ts">
  import { VariableFontHoverByRandomLetter } from "#lib/components/fancy/variable-font-hover-by-random-letter/index.js";
</script>

<div
  class="h-dvh w-dvw items-center justify-center rounded-lg bg-white bg-linear-to-br p-24 font-sans text-[#1f464d]"
>
  <div class="flex h-full w-full items-center justify-center">
    <VariableFontHoverByRandomLetter
      label="Let's Go!"
      staggerDuration={0.03}
      class="flex cursor-pointer items-center justify-center rounded-full px-8 py-5 align-text-top text-4xl sm:text-5xl md:text-7xl"
      fromFontVariationSettings="'wght' 400, 'slnt' 0"
      toFontVariationSettings="'wght' 900, 'slnt' 0"
    />
  </div>
</div>
```

## Usage

```svelte
<script lang="ts">
  import { VariableFontHoverByRandomLetter } from "#lib/components/fancy/variable-font-hover-by-random-letter/index.js";
</script>

<VariableFontHoverByRandomLetter
  label="Hover this text"
  fromFontVariationSettings="'wght' 400"
  toFontVariationSettings="'wght' 900"
  staggerDuration={0.03}
/>
```

## Props

| Prop                        | Type               | Default                    | Description                                                |
| --------------------------- | ------------------ | -------------------------- | ---------------------------------------------------------- |
| `label`                     | `string`           | `required`                 | Text split into individually animated letters.             |
| `fromFontVariationSettings` | `string`           | `"'wght' 400, 'slnt' 0"`   | Font variation settings used before hover.                 |
| `toFontVariationSettings`   | `string`           | `"'wght' 900, 'slnt' -10"` | Font variation settings used while hovered.                |
| `transition`                | `AnimationOptions` | `-`                        | Motion transition applied to each letter.                  |
| `staggerDuration`           | `number`           | `0.03`                     | Delay in seconds between letters in the shuffled sequence. |
| `class`                     | `ClassValue`       | `-`                        | Classes merged onto the text wrapper.                      |

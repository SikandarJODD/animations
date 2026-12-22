# Breathing Text

A text component that animates the font variation settings of letters in a breathing effect continuously. Works only with variable fonts.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/breathing-text.json
npm install motion-sv runed

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/breathing-text.json
yarn add motion-sv runed

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/breathing-text.json
pnpm add motion-sv runed

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/breathing-text.json
bun add motion-sv runed
```

## Preview

```svelte
<script lang="ts">
  import { BreathingText } from "#lib/components/fancy/breathing-text/index.js";
</script>

<div
  class="font-overused-grotesk flex h-80 w-full items-center justify-center bg-white text-3xl text-black sm:text-4xl md:text-5xl"
>
  <BreathingText
    staggerDuration={0.08}
    fromFontVariationSettings="'wght' 100, 'slnt' 0"
    toFontVariationSettings="'wght' 800, 'slnt' -10"
  >
    overused grotesk
  </BreathingText>
</div>
```

## Examples

### 1. Default Example

```svelte
<script lang="ts">
  import { BreathingText } from "#lib/components/fancy/breathing-text/index.js";
</script>

<div
  class="font-overused-grotesk flex h-80 w-full items-center justify-center bg-white text-3xl text-black sm:text-4xl md:text-5xl"
>
  <BreathingText
    staggerDuration={0.08}
    fromFontVariationSettings="'wght' 100, 'slnt' 0"
    toFontVariationSettings="'wght' 800, 'slnt' -10"
  >
    overused grotesk
  </BreathingText>
</div>
```

## Usage

```svelte
<script lang="ts">
  import { BreathingText } from "#lib/components/fancy/breathing-text/index.js";
</script>

<BreathingText
  fromFontVariationSettings="'wght' 100"
  toFontVariationSettings="'wght' 800"
>
  Breathe slowly
</BreathingText>
```

## Props

| Prop                        | Type                                      | Default     | Description                                                     |
| --------------------------- | ----------------------------------------- | ----------- | --------------------------------------------------------------- |
| `children`                  | `Snippet`                                 | `-`         | Text displayed and animated by the component.                   |
| `as`                        | `keyof SvelteHTMLElements`                | `"span"`    | HTML element rendered by the component.                         |
| `fromFontVariationSettings` | `string`                                  | `required`  | Font variation settings used at the start of the animation.     |
| `toFontVariationSettings`   | `string`                                  | `required`  | Font variation settings used at the other end of the animation. |
| `transition`                | `Transition`                              | `-`         | Motion transition applied to each letter.                       |
| `staggerDuration`           | `number`                                  | `0.1`       | Delay in seconds between consecutive letters.                   |
| `staggerFrom`               | `"first" \| "last" \| "center" \| number` | `"first"`   | Letter or position from which the stagger begins.               |
| `repeatDelay`               | `number`                                  | `0.1`       | Delay in seconds between repeated animation cycles.             |
| `class`                     | `ClassValue`                              | `undefined` | Classes merged onto the text wrapper.                           |

# Variable Font Hover By Letter

A text component that animates the font variation settings of letters. Works only with variable fonts.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/variable-font-hover-by-letter.json
npm install motion-sv runed

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/variable-font-hover-by-letter.json
yarn add motion-sv runed

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/variable-font-hover-by-letter.json
pnpm add motion-sv runed

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/variable-font-hover-by-letter.json
bun add motion-sv runed
```

## Preview

```svelte
<script lang="ts">
  import { VariableFontHoverByLetter } from "#lib/components/fancy/variable-font-hover-by-letter/index.js";
</script>

<div
  class="text-foreground dark:text-muted flex h-dvh w-dvw flex-col items-center justify-center rounded-lg bg-white font-sans text-sm sm:text-xl md:text-2xl xl:text-3xl"
>
  <div class="w-full items-center justify-start p-6 sm:p-8 md:p-12 lg:p-16">
    <div class="w-3/4">
      <h2>OPEN ROLES ✽</h2>
      <ul class="mt-6 flex h-full cursor-pointer flex-col space-y-1 md:mt-12">
        <li>
          <VariableFontHoverByLetter
            label="DESIGN ENGINEER (US)"
            staggerDuration={0.03}
            fromFontVariationSettings="'wght' 400, 'slnt' 0"
            toFontVariationSettings="'wght' 900, 'slnt' -10"
          />
        </li>
        <li>
          <VariableFontHoverByLetter
            label="PRODUCT DESIGNER (US/UK)"
            staggerDuration={0}
            transition={{ duration: 1, type: "spring" }}
            fromFontVariationSettings="'wght' 400, 'slnt' -10"
            toFontVariationSettings="'wght' 900, 'slnt' -10"
          />
        </li>
        <li>
          <VariableFontHoverByLetter
            label="ENGINEERING MANAGER (US)"
            fromFontVariationSettings="'wght' 400, 'slnt' 0"
            toFontVariationSettings="'wght' 900, 'slnt' -10"
            staggerFrom="last"
          />
        </li>
        <li>
          <VariableFontHoverByLetter
            label="SALES ENGINEER (US)"
            staggerFrom="center"
            fromFontVariationSettings="'wght' 400, 'slnt' 0"
            toFontVariationSettings="'wght' 900, 'slnt' -10"
          />
        </li>
      </ul>
    </div>
  </div>
</div>
```

## Examples

### 1. Default Example

```svelte
<script lang="ts">
  import { VariableFontHoverByLetter } from "#lib/components/fancy/variable-font-hover-by-letter/index.js";
</script>

<div
  class="text-foreground dark:text-muted flex h-dvh w-dvw flex-col items-center justify-center rounded-lg bg-white font-sans text-sm sm:text-xl md:text-2xl xl:text-3xl"
>
  <div class="w-full items-center justify-start p-6 sm:p-8 md:p-12 lg:p-16">
    <div class="w-3/4">
      <h2>OPEN ROLES ✽</h2>
      <ul class="mt-6 flex h-full cursor-pointer flex-col space-y-1 md:mt-12">
        <li>
          <VariableFontHoverByLetter
            label="DESIGN ENGINEER (US)"
            staggerDuration={0.03}
            fromFontVariationSettings="'wght' 400, 'slnt' 0"
            toFontVariationSettings="'wght' 900, 'slnt' -10"
          />
        </li>
        <li>
          <VariableFontHoverByLetter
            label="PRODUCT DESIGNER (US/UK)"
            staggerDuration={0}
            transition={{ duration: 1, type: "spring" }}
            fromFontVariationSettings="'wght' 400, 'slnt' -10"
            toFontVariationSettings="'wght' 900, 'slnt' -10"
          />
        </li>
        <li>
          <VariableFontHoverByLetter
            label="ENGINEERING MANAGER (US)"
            fromFontVariationSettings="'wght' 400, 'slnt' 0"
            toFontVariationSettings="'wght' 900, 'slnt' -10"
            staggerFrom="last"
          />
        </li>
        <li>
          <VariableFontHoverByLetter
            label="SALES ENGINEER (US)"
            staggerFrom="center"
            fromFontVariationSettings="'wght' 400, 'slnt' 0"
            toFontVariationSettings="'wght' 900, 'slnt' -10"
          />
        </li>
      </ul>
    </div>
  </div>
</div>
```

## Usage

```svelte
<script lang="ts">
  import { VariableFontHoverByLetter } from "#lib/components/fancy/variable-font-hover-by-letter/index.js";
</script>

<VariableFontHoverByLetter
  label="Hover this text"
  fromFontVariationSettings="'wght' 400, 'slnt' 0"
  toFontVariationSettings="'wght' 900, 'slnt' -10"
  staggerFrom="first"
/>
```

## Props

| Prop                        | Type                                      | Default                    | Description                                       |
| --------------------------- | ----------------------------------------- | -------------------------- | ------------------------------------------------- |
| `label`                     | `string`                                  | `required`                 | Text split into individually animated letters.    |
| `fromFontVariationSettings` | `string`                                  | `"'wght' 400, 'slnt' 0"`   | Font variation settings used before hover.        |
| `toFontVariationSettings`   | `string`                                  | `"'wght' 900, 'slnt' -10"` | Font variation settings used while hovered.       |
| `transition`                | `AnimationOptions`                        | `-`                        | Motion transition applied to each letter.         |
| `staggerDuration`           | `number`                                  | `0.03`                     | Delay in seconds between consecutive letters.     |
| `staggerFrom`               | `"first" \| "last" \| "center" \| number` | `"first"`                  | Letter or position from which the stagger begins. |
| `class`                     | `ClassValue`                              | `-`                        | Classes merged onto the text wrapper.             |

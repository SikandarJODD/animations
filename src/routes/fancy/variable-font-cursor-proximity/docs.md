# Variable Font Cursor Proximity

A text component that animates the font variation settings of letters based on the cursor proximity. Works only with variable fonts.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/variable-font-cursor-proximity.json
npm install motion-sv runed

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/variable-font-cursor-proximity.json
yarn add motion-sv runed

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/variable-font-cursor-proximity.json
pnpm add motion-sv runed

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/variable-font-cursor-proximity.json
bun add motion-sv runed
```

## Preview

```svelte
<script lang="ts">
  import { VariableFontCursorProximity } from "#lib/components/fancy/variable-font-cursor-proximity/index.js";

  const texts = [
    "Overstimulated",
    "Underutilized",
    "Familiar",
    "Extraordinary",
  ];
  let containerRef = $state<HTMLDivElement | null>(null);
</script>

<div
  bind:this={containerRef}
  class="relative flex h-dvh w-dvw cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[#ff5941] font-sans"
>
  <div
    class="flex h-full w-full flex-col items-center justify-center gap-4 text-white"
  >
    {#each texts as text}
      <VariableFontCursorProximity
        class="text-4xl leading-none md:text-6xl lg:text-7xl"
        fromFontVariationSettings="'wght' 400, 'slnt' 0"
        toFontVariationSettings="'wght' 900, 'slnt' -10"
        radius={200}
        {containerRef}
      >
        {text}
      </VariableFontCursorProximity>
    {/each}
  </div>
</div>
```

## Examples

### 1. Falloff

Use an exponential falloff to create a tighter response around the cursor.

```svelte
<script lang="ts">
  import { VariableFontCursorProximity } from "#lib/components/fancy/variable-font-cursor-proximity/index.js";

  const copy = `Modern typography is based primarily on the theories and principles of design evolved in the 20's and 30's of our century. It was Mallarmé and Rimbaud in the 19th century and Apollinaire in the early 20th century who paved the way to a new understanding of the possibilities inherent in typography and who, released from conventional prejudices and fetters, created through their experiments the basis for the pioneer achievements of the theoreticians and practitioners that followed. Walter Dexel, El Lissitzky, Kurt Schwitters, Jan Tschichold, Paul Renner, Moholy-Nagy, Joost Schmidt etc. breathed new life into an unduly rigid typography. In his book "Die neue Typografie" (1928) J. Tschichold formulated the rules of an up-to-date and objective typography which met the needs of the age.`;
  let containerRef = $state<HTMLDivElement | null>(null);
</script>

<div
  bind:this={containerRef}
  class="relative flex h-dvh w-dvw cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-white p-8 font-sans sm:p-16 md:p-20 lg:p-24"
>
  <div class="grid h-full w-full items-center justify-center text-justify">
    <VariableFontCursorProximity
      class="-m-4 p-2 text-xs leading-tight text-[#ff5941] sm:text-sm md:text-base lg:text-lg"
      fromFontVariationSettings="'wght' 400, 'slnt' 0"
      toFontVariationSettings="'wght' 900, 'slnt' -10"
      falloff="exponential"
      radius={70}
      {containerRef}
    >
      {copy}
    </VariableFontCursorProximity>
  </div>
</div>
```

## Usage

```svelte
<script lang="ts">
  import { VariableFontCursorProximity } from "#lib/components/fancy/variable-font-cursor-proximity/index.js";

  let containerRef = $state<HTMLDivElement | null>(null);
</script>

<div bind:this={containerRef} class="h-80">
  <VariableFontCursorProximity
    {containerRef}
    fromFontVariationSettings="'wght' 400, 'slnt' 0"
    toFontVariationSettings="'wght' 900, 'slnt' -10"
    radius={160}
  >
    Move near this text
  </VariableFontCursorProximity>
</div>
```

## Props

| Prop                        | Type                                      | Default    | Description                                                   |
| --------------------------- | ----------------------------------------- | ---------- | ------------------------------------------------------------- |
| `children`                  | `Snippet`                                 | `-`        | Text split into individually animated letters.                |
| `as`                        | `keyof SvelteHTMLElements`                | `"span"`   | HTML element rendered by the component.                       |
| `fromFontVariationSettings` | `string`                                  | `required` | Font variation settings used outside the proximity radius.    |
| `toFontVariationSettings`   | `string`                                  | `required` | Font variation settings used at the center of a letter.       |
| `containerRef`              | `HTMLElement \| SVGElement \| null`       | `required` | Element whose bounds the cursor position is measured against. |
| `radius`                    | `number`                                  | `50`       | Distance in pixels over which the cursor affects each letter. |
| `falloff`                   | `"linear" \| "exponential" \| "gaussian"` | `"linear"` | Curve used to reduce the effect as distance increases.        |
| `class`                     | `ClassValue`                              | `-`        | Classes merged onto the text wrapper.                         |
| `ref`                       | `HTMLElement \| null`                     | `null`     | Bindable reference to the rendered root element.              |

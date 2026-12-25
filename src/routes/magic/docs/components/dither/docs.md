# Dither

An animated layer of Bayer-dithered square dots. Pick one of 17 patterns, dither an image or a video, or write your own GLSL field, in your theme colors.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/r/dither.json
npm install runed cn

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/r/dither.json
yarn add runed cn

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/r/dither.json
pnpm add runed cn

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/r/dither.json
bun add runed cn
```

## Preview

```svelte
<script lang="ts">
  import { Dither } from "#lib/components/magic/dither/index.ts";
</script>

<section
  class="bg-background relative isolate flex h-[420px] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-lg px-4 pb-28 text-center select-none md:h-[500px] md:gap-6 md:px-6 md:pb-24"
>
  <Dither
    pattern="horizon"
    colors={["var(--dither-low)", "var(--dither-mid)", "var(--dither-high)"]}
    class="-z-10 [--dither-high:#4c1d95] [--dither-low:#c4b5fd] [--dither-mid:#7c3aed] dark:[--dither-high:#ede9fe] dark:[--dither-low:#2e1065] dark:[--dither-mid:#8b5cf6]"
  />
  <h1
    class="max-w-xl text-3xl font-semibold tracking-tighter text-balance sm:text-4xl md:text-6xl"
  >
    Light, rendered one dot at a time
  </h1>
  <p class="text-muted-foreground max-w-md text-sm text-balance md:text-base">
    An ordered dither that follows your theme and your brand colors.
  </p>
  <div class="flex flex-wrap justify-center gap-2 md:gap-3">
    <button
      type="button"
      class="bg-foreground text-background h-9 rounded-full px-4 text-sm font-medium whitespace-nowrap md:h-10 md:px-5"
    >
      Get started
    </button>
    <button
      type="button"
      class="bg-background/80 h-9 rounded-full border px-4 text-sm font-medium whitespace-nowrap backdrop-blur md:h-10 md:px-5"
    >
      Learn more
    </button>
  </div>
</section>
```

## Usage

```svelte
<script lang="ts">
  import { Dither } from "#lib/components/magic/dither/index.js";
</script>

<div class="relative h-64 w-full overflow-hidden rounded-xl border">
  <Dither pattern="horizon" colors="var(--primary)" />
</div>
```

### 1. CSS variables

- `--dither-low` Dimmest color in the example palette.
- `--dither-mid` Middle color in the example palette.
- `--dither-high` Brightest color in the example palette.
- `--dither-ground` Fallback background for palette patterns.
- `--dither-dot-color` Fallback dot color.
- `--dither-spacing` Fallback distance between dots.

Define a palette variable in CSS and pass it to Dither with `colors="var(--dither-high)"`. Dither sets the fallback variables automatically.

```svelte
<script lang="ts">
  import { Dither } from "#lib/components/magic/dither/index.js";
</script>

<div class="palette">
  <!-- List the colors from dimmest to brightest. -->
  <Dither
    colors={["var(--dither-low)", "var(--dither-mid)", "var(--dither-high)"]}
  />
</div>

<style>
  .palette {
    /* Give Dither a box to fill. */
    position: relative;
    height: 12rem;
    --dither-low: #2e1065;
    --dither-mid: #7c3aed;
    --dither-high: #ede9fe;
  }
</style>
```

### 2. Light and dark mode

```css
/* Add this below the light palette in the same <style> block. */
/* These colors take over when <html> has the dark class. */
:global(.dark) .palette {
  --dither-low: #581c87;
  --dither-mid: #a78bfa;
  --dither-high: #faf5ff;
}
```

## Examples

### 1. Card Backgrounds

```svelte
<script lang="ts">
  import { Dither } from "#lib/components/magic/dither/index.ts";
  import { cn } from "cn";

  const cards = [
    {
      pattern: "glow",
      title: "Live previews",
      body: "Every branch gets a URL the moment you push.",
      class: "md:col-span-2",
    },
    {
      pattern: "clouds",
      title: "Edge cache",
      body: "Static assets served from 300 cities.",
      class: "",
    },
    {
      pattern: "waves",
      title: "Instant rollbacks",
      body: "Go back to any deploy in one click.",
      class: "md:col-span-3",
    },
  ] as const;
</script>

<div class="grid w-full max-w-3xl gap-4 py-4 md:grid-cols-3 lg:py-8">
  {#each cards as card}
    <div
      class={cn(
        "bg-card relative flex h-44 flex-col justify-end overflow-hidden rounded-xl border p-5 select-none md:h-56 md:p-6",
        card.class
      )}
    >
      <Dither
        pattern={card.pattern}
        colors="var(--muted-foreground)"
        intensity={0.6}
        interactive
      />
      <!-- Fades the dots out behind the text so it stays readable.  -->
      <div
        class="from-card absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t to-transparent"
      ></div>
      <h3 class="relative text-lg font-semibold tracking-tight">
        {card.title}
      </h3>
      <p class="text-muted-foreground relative text-sm">{card.body}</p>
    </div>
  {/each}
</div>
```

### 2. Pointer Glow

```svelte
<script lang="ts">
  import { Dither } from "#lib/components/magic/dither/index.ts";
  import { cn } from "cn";

  let interactive = $state(false);

  let toggle = () => {
    interactive = !interactive;
  };
</script>

<div
  class="bg-background relative flex h-72 w-full items-end justify-center overflow-hidden rounded-lg p-4 select-none md:h-[450px] md:p-6"
>
  <Dither
    pattern="clouds"
    colors="var(--foreground)"
    dotSize={2}
    intensity={0.3}
    {interactive}
  />
  <button
    type="button"
    aria-pressed={interactive}
    onclick={toggle}
    class="bg-background/80 relative flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium backdrop-blur transition-[scale] duration-150 ease-out active:scale-[0.96]"
  >
    <span
      class={cn(
        "size-2 rounded-full",
        interactive ? "bg-emerald-500" : "bg-muted-foreground/40"
      )}
    ></span>
    Mouse interaction {interactive ? "on" : "off"}
  </button>
</div>
```

### 3. Text Mask

```svelte
<script>
  import { Dither } from "#lib/components/magic/dither/index.ts";
</script>

<div
  class="relative isolate h-64 w-full overflow-hidden rounded-lg bg-white md:h-[400px] dark:bg-black"
>
  <Dither
    pattern="clouds"
    colors={["var(--dither-low)", "var(--dither-mid)", "var(--dither-high)"]}
    intensity={1.1}
    class="[--dither-high:#ff3e00] [--dither-low:#ffb088] [--dither-mid:#ff8c55] dark:[--dither-high:#ecfeff] dark:[--dither-low:#0e7490] dark:[--dither-mid:#22d3ee]"
  />
  <!-- The overlay hides the dots everywhere except inside the letters. -->
  <div
    class="absolute inset-0 flex items-center justify-center bg-white mix-blend-screen select-none dark:bg-black dark:mix-blend-multiply"
  >
    <span
      class="text-7xl leading-none font-black tracking-tighter text-black sm:text-9xl dark:text-white"
    >
      Dither
    </span>
  </div>
</div>
```

### 4. Image Dither

```svelte
<script>
  import { Dither } from "#lib/components/magic/dither/index.ts";
</script>

<div
  class="relative h-72 w-full overflow-hidden rounded-lg bg-black md:h-[500px]"
>
  <Dither
    src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop"
    colors={["#7c2d12", "#fb923c", "#fff7ed"]}
    dotSize={2}
    intensity={0.8}
  />
</div>
```

### 5. Custom Shader

```svelte
<script>
  import { Dither } from "#lib/components/magic/dither/index.ts";

  const ribbons = `
float field(vec2 uv, float t) {
  vec2 p = vec2(uv.x * uAspect, uv.y);
  float warp = fbm(p * 2.0 + vec2(t * 0.1, 0.0)) * 3.0;
  float ribbon = 0.5 + 0.5 * sin((p.x + p.y) * 10.0 + warp - t);
  return ribbon * ribbon * smoothstep(0.0, 0.6, uv.y);
}`;
</script>

<div
  class="bg-background relative h-72 w-full overflow-hidden rounded-lg border md:h-[400px]"
>
  <Dither colors={["transparent", "var(--primary)"]} shader={ribbons} />
</div>
```

### 6. Built-in Patterns

```svelte
<script>
  import { DITHER_PATTERNS } from "#lib/components/magic/dither/dither-patterns.ts";
  import { Dither } from "#lib/components/magic/dither/index.ts";
</script>

<div class="grid w-full grid-cols-2 gap-3">
  {#each DITHER_PATTERNS as pattern}
    <div
      class="bg-background relative flex aspect-4/3 items-end overflow-hidden rounded-lg border p-2 select-none"
    >
      <Dither {pattern} />
      <code
        class="bg-background/80 text-foreground relative rounded-md border px-1.5 py-0.5 font-mono text-xs backdrop-blur"
      >
        {pattern}
      </code>
    </div>
  {/each}
</div>
```

## Props

Dither fills its nearest positioned parent. Choose one source from pattern, src, or shader.

| Prop          | Type                          | Default                                | Description                                                                                                                                               |
| ------------- | ----------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pattern`     | `DitherPattern`               | `"horizon"`                            | One of the 17 built-in presets listed in the Built-in Patterns example.                                                                                   |
| `src`         | `string`                      | `-`                                    | Image or video URL. Brighter areas get more dots. Videos loop muted, and remote files must allow CORS.                                                    |
| `shader`      | `string`                      | `-`                                    | GLSL with a float field(vec2 uv, float t) function that returns brightness from 0 to 1. UV starts at the bottom left, and t is animation time in seconds. |
| `colors`      | `string \| readonly string[]` | `"currentColor" or the preset palette` | A CSS color or a list of colors from dimmest to brightest. Accepts CSS variables and transparent.                                                         |
| `matrix`      | `2 \| 4 \| 8`                 | `Preset size or 8`                     | Bayer matrix size. Smaller values create coarser bands.                                                                                                   |
| `dotSize`     | `number`                      | `1`                                    | Dot size in CSS pixels, rounded to a whole number of device pixels.                                                                                       |
| `intensity`   | `number`                      | `0.75`                                 | Brightness of the field. Higher values fill more dots.                                                                                                    |
| `speed`       | `number`                      | `1`                                    | Animation speed for patterns and shaders. Set to 0 to hold a frame.                                                                                       |
| `fps`         | `number`                      | `30`                                   | Frame rate cap for the animation.                                                                                                                         |
| `interactive` | `boolean`                     | `false`                                | Brightens dots around the pointer or an active touch.                                                                                                     |
| `class`       | `ClassValue`                  | `-`                                    | Additional classes for the outer div.                                                                                                                     |
| `style`       | `string \| null`              | `-`                                    | Inline styles for the outer div.                                                                                                                          |
| `ref`         | `HTMLDivElement \| null`      | `null`                                 | Use bind:ref to access the outer div.                                                                                                                     |

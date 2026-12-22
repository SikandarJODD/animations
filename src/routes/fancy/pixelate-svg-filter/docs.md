# Pixelate Svg Filter

A filter component that applies a pixelation effect with an SVG filter. Safari is not supported.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/pixelate-svg-filter.json

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/pixelate-svg-filter.json

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/pixelate-svg-filter.json

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/pixelate-svg-filter.json
```

## Preview

```svelte
<script>
  import { PixelateSvgFilter } from "#lib/components/fancy/pixelate-svg-filter/index.js";
  import { Button } from "#lib/components/ui/button/index.js";
  import { fade } from "svelte/transition";
  let isBlur = $state(false);
  let updateBlur = () => {
    isBlur = !isBlur;
  };
</script>

{#if isBlur}
  <PixelateSvgFilter id="pixelate-filter" />
{/if}
<Button
  variant="blue"
  class="absolute top-3 left-3 cursor-pointer rounded-full"
  size="sm"
  onclick={updateBlur}
>
  Make it {isBlur ? "Normal" : "Pixelated"}
</Button>

{#key isBlur}
  <div
    in:fade|global
    style="filter: {isBlur ? 'url(#pixelate-filter)' : 'none'}"
    class="text-4xl"
  >
    filter will be applied here
  </div>
{/key}
```

## Examples

### 1. Video Pixelate Demo

```svelte
<script lang="ts">
  import { PixelateSvgFilter } from "#lib/components/fancy/pixelate-svg-filter/index.js";
  let mousePosition = $state({ x: 0, y: 0 });
  // Derived Pixel Size based on Mouse X Position
  let updateMousePosition = (event: MouseEvent) => {
    mousePosition.x = event.clientX;
    mousePosition.y = event.clientY;
  };
  let pixelSize = $derived(Math.min(Math.max(mousePosition.x / 100, 1), 64));
  $inspect(pixelSize, "pixelSize");
  $inspect(mousePosition, "mousePosition");
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class="relative flex h-dvh w-dvw flex-col items-center justify-center gap-4 bg-white dark:bg-black"
  onmousemove={updateMousePosition}
>
  <PixelateSvgFilter id="pixelate-filter" size={pixelSize} crossLayers />
  <div
    id="image-container"
    class="relative h-1/2 w-1/2 overflow-hidden text-white md:w-1/3"
    style="filter: url(#pixelate-filter)"
  >
    <video
      src="https://cdn.cosmos.so/96ae0b34-289d-489d-94a1-c68925ddd3a9.mp4"
      class="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      playsInline
      loop
    ></video>
  </div>
</div>
```

### 2. Image Pixelate Demo

```svelte

```

## Usage

```svelte
<script lang="ts">
  import { PixelateSvgFilter } from "#lib/components/fancy/pixelate-svg-filter/index.js";

  let pixelated = $state(true);
</script>

<div class="relative w-fit overflow-hidden rounded-2xl">
  <PixelateSvgFilter id="portrait-pixelate" size={12} crossLayers />

  <img
    src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=720&q=80"
    alt="Portrait of a woman outdoors"
    class="h-96 w-72 object-cover transition-[filter] duration-300"
    style:filter={pixelated ? "url(#portrait-pixelate)" : "none"}
  />

  <button
    type="button"
    class="absolute right-3 bottom-3 rounded-full bg-black/70 px-4 py-2 text-sm text-white backdrop-blur"
    onclick={() => (pixelated = !pixelated)}
  >
    {pixelated ? "Show original" : "Pixelate image"}
  </button>
</div>
```

## Props

No documented props.

# Marquee Along SVG Path

A component that scrolls html elements along an SVG path.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/marquee-along-svg-path.json
npm install motion-sv runed svg-path-commander

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/marquee-along-svg-path.json
yarn add motion-sv runed svg-path-commander

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/marquee-along-svg-path.json
pnpm add motion-sv runed svg-path-commander

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/marquee-along-svg-path.json
bun add motion-sv runed svg-path-commander
```

## Preview

```svelte
<script lang="ts">
  import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

  const path =
    "M1 209.434C58.5872 255.935 387.926 325.938 482.583 209.434C600.905 63.8051 525.516 -43.2211 427.332 19.9613C329.149 83.1436 352.902 242.723 515.041 267.302C644.752 286.966 943.56 181.94 995 156.5";

  const imageIds = [
    "b9909337-7a53-48bc-9672-33fbd0f040a1",
    "ecdc9dd7-2862-4c28-abb1-dcc0947390f3",
    "79de41ec-baa4-4ac0-a9a4-c090005ca640",
    "1a18b312-21cd-4484-bce5-9fb7ed1c5e01",
    "d765f64f-7a66-462f-8b2d-3d7bc8d7db55",
    "6b9f08ea-f0c5-471f-a620-71221ff1fb65",
    "40a09525-4b00-4666-86f0-3c45f5d77605",
    "14f05ab6-b4d0-4605-9007-8a2190a249d0",
    "d05009a2-a2f8-4a4c-a0de-e1b0379dddb8",
    "ba646e35-efc2-494a-961b-b40f597e6fc9",
    "e899f9c3-ed48-4899-8c16-fbd5a60705da",
    "24e83c11-c607-45cd-88fb-5059960b56a0",
    "cd346bce-f415-4ea7-8060-99c5f7c1741a",
  ];
</script>

<div
  class="h-full min-h-64 w-full overflow-hidden bg-zinc-50 dark:bg-zinc-950"
>
  <MarqueeAlongSvgPath
    items={imageIds}
    {path}
    viewBox="0 0 996 330"
    baseVelocity={8}
    slowdownOnHover
    draggable
    repeat={2}
    dragSensitivity={0.1}
    class="size-full scale-105"
    responsive
    grabCursor
  >
    {#snippet children(id, index)}
      <img
        src={`https://cdn.cosmos.so/${id}?format=jpeg`}
        alt={`Artwork ${index + 1}`}
        class="w-14 object-cover transition-transform duration-300 hover:scale-150"
        decoding="async"
        draggable={false}
      />
    {/snippet}
  </MarqueeAlongSvgPath>
</div>
```

## Usage

### 1. Add your labels and path

Put the text you want to move in `items`. To use your own SVG, take `path` from the `d` attribute on its `<path>` and `viewBox` from its `<svg>`.

```svelte
<script lang="ts">
  import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

  const items = ["Svelte", "Motion", "SVG"];
  const path = "M20 70 Q160 10 300 70";
  const viewBox = "0 0 320 100";
</script>
```

### 2. Render the labels

Paste this below the script. The `children` snippet renders a `<span>` for each label. Set `repeat={1}` to show each label once.

```svelte
<MarqueeAlongSvgPath {items} {path} {viewBox} height={120} repeat={1} showPath>
  {#snippet children(item)}
    <span>{item}</span>
  {/snippet}
</MarqueeAlongSvgPath>
```

### 3. Hide the line

You should see the labels move along the curve. Remove `showPath` to hide the line. Add `draggable` to let people drag the labels.

## Examples

### 1. Show the path

Turn on Show path to see the line the shapes follow.

```svelte
<script lang="ts">
  import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

  const path =
    "M72 128 C72 38 184 38 320 128 S568 218 568 128 S456 38 320 128 S72 218 72 128Z";
  const shapes = [
    {
      color: "oklch(0.633 0.281 25.7)",
      d: "M20 8 C23 15 18 22 11 21 C5 22 2 17 3 11 C4 5 8 3 13 3 C16 3 19 5 20 8Z M4 13 C4 7 8 4 13 4",
    },
    {
      color: "oklch(0.720 0.170 181.8)",
      d: "M4 5 L19.5 4 L20 19 L4.5 20Z M6 6 L17 5.4 M18.7 11 L19 18",
    },
    {
      color: "oklch(0.612 0.224 254.1)",
      d: "M12 3 C19 3 21 5 21 12 C21 18 19 21 12 21 C5 21 3 19 3 12 C3 5 5 3 12 3Z M5 15 Q4 8 7 6",
    },
    {
      color: "oklch(0.733 0.199 55.7)",
      d: "M11.7 3 L21 19 L3 20Z M6 18 L15 17.6 M13 6 L18.6 16",
    },
    {
      color: "oklch(0.602 0.299 322.5)",
      d: "M7 4 L17 3.8 L22 11.6 L17.4 20 L7 20.5 L2.5 12Z M8 5.4 L16.5 5 M18.8 15 L16.7 19",
    },
  ];
  let showPath = $state(false);
</script>

<div class="relative w-full bg-zinc-50 pt-12 dark:bg-zinc-950">
  <MarqueeAlongSvgPath
    items={shapes}
    {path}
    viewBox="0 0 640 256"
    class="h-56 text-zinc-400 sm:h-64 dark:text-zinc-500"
    baseVelocity={8}
    repeat={4}
    responsive
    {showPath}
  >
    {#snippet children(shape)}
      <svg viewBox="0 0 24 24" class="size-5 sm:size-6" aria-hidden="true">
        <path
          d={shape.d}
          fill="none"
          stroke={shape.color}
          stroke-width="1.25"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    {/snippet}
  </MarqueeAlongSvgPath>

  <label
    class="absolute top-3 left-3 z-10 flex min-h-8 cursor-pointer items-center gap-2 rounded-lg bg-[#edf1ee] px-2.5 text-xs dark:bg-zinc-900"
  >
    <input
      type="checkbox"
      bind:checked={showPath}
      class="size-3.5 accent-zinc-700 dark:accent-zinc-300"
    />
    Show path
  </label>
</div>
```

### 2. Change the speed

Move the slider to change the speed. Zero pauses the shapes.

```svelte
<script lang="ts">
  import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

  const path =
    "M80 142 C80 70 246 43 390 53 C516 62 575 79 575 132 C575 194 442 213 303 213 C172 213 80 204 80 142Z";
  const shapes = [
    {
      color: "oklch(0.630 0.276 17.9)",
      d: "M20 8 C23 15 18 22 11 21 C5 22 2 17 3 11 C4 5 8 3 13 3 C16 3 19 5 20 8Z M4 13 C4 7 8 4 13 4",
    },
    {
      color: "oklch(0.720 0.159 203.3)",
      d: "M4 5 L19.5 4 L20 19 L4.5 20Z M6 6 L17 5.4 M18.7 11 L19 18",
    },
    {
      color: "oklch(0.539 0.271 279.3)",
      d: "M12 3 C19 3 21 5 21 12 C21 18 19 21 12 21 C5 21 3 19 3 12 C3 5 5 3 12 3Z M5 15 Q4 8 7 6",
    },
    {
      color: "oklch(0.865 0.198 90.4)",
      d: "M11.7 3 L21 19 L3 20Z M6 18 L15 17.6 M13 6 L18.6 16",
    },
    {
      color: "oklch(0.612 0.224 254.1)",
      d: "M7 4 L17 3.8 L22 11.6 L17.4 20 L7 20.5 L2.5 12Z M8 5.4 L16.5 5 M18.8 15 L16.7 19",
    },
  ];
  let speed = $state(8);
</script>

<div class="relative w-full bg-zinc-50 pt-12 dark:bg-zinc-950">
  <MarqueeAlongSvgPath
    items={shapes}
    {path}
    viewBox="0 0 640 256"
    class="h-56 sm:h-64"
    repeat={4}
    responsive
    baseVelocity={speed}
  >
    {#snippet children(shape)}
      <svg viewBox="0 0 24 24" class="size-5 sm:size-6" aria-hidden="true">
        <path
          d={shape.d}
          fill="none"
          stroke={shape.color}
          stroke-width="1.25"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    {/snippet}
  </MarqueeAlongSvgPath>

  <label
    class="absolute top-3 left-3 z-10 flex min-h-8 items-center gap-2 rounded-lg bg-[#edf1ee] px-2.5 text-xs dark:bg-zinc-900"
  >
    <span>Speed</span>
    <input
      type="range"
      min="0"
      max="24"
      step="1"
      bind:value={speed}
      class="w-24 accent-zinc-700 sm:w-32 dark:accent-zinc-300"
    />
    <span
      class="text-muted-foreground w-6 text-right tabular-nums"
      aria-hidden="true"
    >
      {speed}
    </span>
  </label>
</div>
```

### 3. Scale the shapes

Turn on Scale shapes to shrink the pieces while the path stays in place.

```svelte
<script lang="ts">
  import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

  const path =
    "M104 150 C104 91 194 63 321 72 C457 82 535 102 535 151 C535 204 414 206 305 196 C187 185 104 205 104 150Z";
  const shapes = [
    {
      color: "oklch(0.620 0.110 57.2)",
      d: "M20 8 C23 15 18 22 11 21 C5 22 2 17 3 11 C4 5 8 3 13 3 C16 3 19 5 20 8Z M4 13 C4 7 8 4 13 4",
    },
    {
      color: "oklch(0.720 0.169 220.0)",
      d: "M4 5 L19.5 4 L20 19 L4.5 20Z M6 6 L17 5.4 M18.7 11 L19 18",
    },
    {
      color: "oklch(0.720 0.288 147.4)",
      d: "M12 3 C19 3 21 5 21 12 C21 18 19 21 12 21 C5 21 3 19 3 12 C3 5 5 3 12 3Z M5 15 Q4 8 7 6",
    },
    {
      color: "oklch(0.602 0.299 322.5)",
      d: "M11.7 3 L21 19 L3 20Z M6 18 L15 17.6 M13 6 L18.6 16",
    },
    {
      color: "oklch(0.630 0.276 17.9)",
      d: "M7 4 L17 3.8 L22 11.6 L17.4 20 L7 20.5 L2.5 12Z M8 5.4 L16.5 5 M18.8 15 L16.7 19",
    },
  ];
  let responsive = $state(false);
</script>

<div class="relative w-full bg-zinc-50 pt-12 dark:bg-zinc-950">
  <MarqueeAlongSvgPath
    items={shapes}
    {path}
    viewBox="0 0 640 256"
    class="mx-auto h-56 w-full max-w-xs text-zinc-400 sm:h-64 dark:text-zinc-500"
    baseVelocity={8}
    repeat={4}
    showPath
    {responsive}
  >
    {#snippet children(shape)}
      <svg viewBox="0 0 24 24" class="size-7" aria-hidden="true">
        <path
          d={shape.d}
          fill="none"
          stroke={shape.color}
          stroke-width="1.25"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    {/snippet}
  </MarqueeAlongSvgPath>

  <label
    class="absolute top-3 left-3 z-10 flex min-h-8 cursor-pointer items-center gap-2 rounded-lg bg-[#edf1ee] px-2.5 text-xs dark:bg-zinc-900"
  >
    <input
      type="checkbox"
      bind:checked={responsive}
      class="size-3.5 accent-zinc-700 dark:accent-zinc-300"
    />
    Scale shapes
  </label>
</div>
```

### 4. Morph the path

Pick a path and watch the shapes follow it as the curve changes.

```svelte
<script lang="ts">
  import { onDestroy } from "svelte";
  import { animate, mix, useReducedMotion } from "motion-sv";
  import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

  // Each track has twelve cubic curves, including the spiral.
  const tracks = [
    {
      name: "Tilt",
      d: "M84 175 C74.3 161 83.2 145.1 104.1 129.4 C124.9 113.7 157.7 98.2 195.9 84.9 C234.1 71.7 277.7 60.7 320 54 C362.3 47.3 402.2 42.8 437.3 41.4 C472.4 40.1 502.6 42 525.7 48.2 C548.8 54.4 564.7 65 571 81 C578.7 100.3 568.2 118.8 546.1 135.6 C524.1 152.4 490.4 167.6 451.5 180.4 C412.7 193.2 368.7 203.7 326 211 C283.3 218.3 246.7 223.2 215.3 224.3 C183.9 225.4 157.7 222.8 136.1 215 C114.4 207.2 97.3 194.3 84 175",
    },
    {
      name: "Triangle",
      d: "M207.1 204 C187.8 204 175.5 201.6 170.5 196.9 C165.4 192.2 167.5 185.2 176.7 175.8 C194.6 157.5 212.6 139.3 230.5 121 C248.4 102.7 266.4 84.5 284.3 66.2 C293.5 56.8 303 52.1 312.7 52.1 C322.4 52.1 332.3 56.8 342.4 66.2 C362.1 84.5 381.8 102.7 401.5 121 C421.2 139.3 440.9 157.5 460.6 175.8 C470.7 185.2 473.5 192.2 468.9 196.9 C464.2 201.6 452.2 204 432.9 204 C395.2 204 357.6 204 320 204 C282.4 204 244.8 204 207.1 204",
    },
    {
      name: "Square",
      d: "M261.1 219 C250.1 219 241.8 216.3 236.3 211 C230.8 205.7 228 197.8 228 187.1 C228 168.3 228 149.4 228 130.5 C228 111.6 228 92.7 228 73.9 C228 63.2 230.8 55.3 236.3 50 C241.8 44.7 250.1 42 261.1 42 C280.7 42 300.4 42 320 42 C339.6 42 359.3 42 378.9 42 C401 42 412 52.6 412 73.9 C412 111.6 412 149.4 412 187.1 C412 208.4 401 219 378.9 219 C339.6 219 300.4 219 261.1 219",
    },
    {
      name: "Hexagon",
      d: "M180.9 147.6 C169 134.5 169 121.5 180.9 108.5 C195 93.2 209 77.8 223.1 62.5 C235 49.5 253.1 43 277.3 43 C305.8 43 334.2 43 362.7 43 C386.9 43 405 49.5 416.9 62.5 C431 77.8 445 93.2 459.1 108.5 C471 121.5 471 134.5 459.1 147.6 C445 162.8 431 178.2 416.9 193.4 C405 206.5 386.9 213 362.7 213 C334.2 213 305.8 213 277.3 213 C253.1 213 235 206.5 223.1 193.4 C209 178.2 195 162.8 180.9 147.6",
    },
    {
      name: "Spiral",
      d: "M293.8 136.1 C282.8 133.6 273.7 127.1 275.7 119.5 C277.6 112 291.3 103.7 313.2 100.4 C335.1 97.1 364.5 99.2 385.4 107.6 C406.4 116.1 417.5 130.7 408.6 144.9 C399.8 159.1 370.6 172.2 331.8 176.2 C293.1 180.3 246.2 174.9 215.3 160.6 C184.4 146.3 171.3 123.5 187.1 102.6 C202.8 81.8 247.5 63.9 303.1 59.1 C358.7 54.3 423 63 463.9 83.2 C504.8 103.4 519.9 134.4 497.3 161.8 C474.6 189.3 414.4 212 342 217.6 C269.6 223.2 187.7 211.1 136.9 185",
    },
  ];
  const shapes = [
    {
      color: "oklch(0.630 0.276 17.9)",
      d: "M20 8 C23 15 18 22 11 21 C5 22 2 17 3 11 C4 5 8 3 13 3 C16 3 19 5 20 8Z M4 13 C4 7 8 4 13 4",
    },
    {
      color: "oklch(0.720 0.170 181.8)",
      d: "M4 5 L19.5 4 L20 19 L4.5 20Z M6 6 L17 5.4 M18.7 11 L19 18",
    },
    {
      color: "oklch(0.612 0.224 254.1)",
      d: "M12 3 C19 3 21 5 21 12 C21 18 19 21 12 21 C5 21 3 19 3 12 C3 5 5 3 12 3Z M5 15 Q4 8 7 6",
    },
    {
      color: "oklch(0.733 0.199 55.7)",
      d: "M11.7 3 L21 19 L3 20Z M6 18 L15 17.6 M13 6 L18.6 16",
    },
    {
      color: "oklch(0.720 0.288 147.4)",
      d: "M7 4 L17 3.8 L22 11.6 L17.4 20 L7 20.5 L2.5 12Z M8 5.4 L16.5 5 M18.8 15 L16.7 19",
    },
    {
      color: "oklch(0.602 0.299 322.5)",
      d: "M20 8 C23 15 18 22 11 21 C5 22 2 17 3 11 C4 5 8 3 13 3 C16 3 19 5 20 8Z M5 15 Q8 20 13 19",
    },
  ];

  let selected = $state(0);
  let path = $state(tracks[0].d);
  let stopMorph: (() => void) | undefined;
  const reducedMotion = useReducedMotion();

  function selectTrack(index: number) {
    if (selected === index) return;

    stopMorph?.();
    selected = index;
    const target = tracks[index].d;

    if (reducedMotion.current) {
      path = target;
      return;
    }

    // Start from the curve on screen, so a second click never snaps back.
    const interpolate = mix(path, target);
    const animation = animate(0, 1, {
      duration: 0.7,
      ease: "easeInOut",
      onUpdate: (progress) => {
        path = interpolate(progress);
      },
      onComplete: () => {
        path = target;
      },
    });
    stopMorph = () => animation.stop();
  }

  onDestroy(() => stopMorph?.());
</script>

<div class="relative w-full bg-zinc-50 pt-20 sm:pt-14 dark:bg-zinc-950">
  <MarqueeAlongSvgPath
    items={shapes}
    {path}
    viewBox="0 0 640 256"
    class="h-64 text-zinc-400 sm:h-80 dark:text-zinc-500"
    baseVelocity={8}
    repeat={4}
    responsive
    showPath
  >
    {#snippet children(shape)}
      <svg viewBox="0 0 24 24" class="size-5 sm:size-6" aria-hidden="true">
        <path
          d={shape.d}
          fill="none"
          stroke={shape.color}
          stroke-width="1.25"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    {/snippet}
  </MarqueeAlongSvgPath>

  <div
    class="absolute top-3 right-3 left-3 z-10 flex w-fit max-w-[calc(100%-1.5rem)] flex-wrap gap-0.5 rounded-lg bg-[#edf1ee] p-1 dark:bg-zinc-900"
    role="group"
    aria-label="Path shape"
  >
    {#each tracks as track, index (track.name)}
      <button
        type="button"
        aria-pressed={selected === index}
        onclick={() => selectTrack(index)}
        class="hover:bg-muted aria-pressed:bg-foreground aria-pressed:text-background rounded-md px-2 py-1 text-xs"
      >
        {track.name}
      </button>
    {/each}
  </div>
</div>
```

## Props

| Prop                       | Type                                           | Default                           | Description                                                                |
| -------------------------- | ---------------------------------------------- | --------------------------------- | -------------------------------------------------------------------------- |
| `items`                    | `readonly T[]`                                 | `required`                        | Items spaced evenly along the path.                                        |
| `children`                 | `Snippet<[T, number]>`                         | `required`                        | Renders each item with its original index.                                 |
| `path`                     | `string`                                       | `required`                        | SVG path data, in the same format as a path's d attribute.                 |
| `getItemKey`               | `(item: T, index: number) => string \| number` | `Item index`                      | Provides a stable key for each item.                                       |
| `class`                    | `ClassValue`                                   | `-`                               | Classes for the outer wrapper.                                             |
| `pathId`                   | `string`                                       | `Auto-generated`                  | ID of the SVG path element.                                                |
| `viewBox`                  | `string`                                       | `"0 0 100 100"`                   | Coordinate space used by the path.                                         |
| `preserveAspectRatio`      | `PreserveAspectRatio`                          | `"xMidYMid meet"`                 | Controls how the SVG viewBox fits and aligns in its viewport.              |
| `width`                    | `string \| number`                             | `"100%"`                          | Width of the SVG viewport.                                                 |
| `height`                   | `string \| number`                             | `"100%"`                          | Height of the SVG viewport.                                                |
| `showPath`                 | `boolean`                                      | `false`                           | Draws the path with the current text color.                                |
| `responsive`               | `boolean`                                      | `false`                           | Scales items with the SVG. By default, items keep their original size.     |
| `repeat`                   | `number`                                       | `3`                               | Number of copies of the item list, including the original.                 |
| `baseVelocity`             | `number`                                       | `5`                               | Percentage points of the path traveled per second.                         |
| `direction`                | `"normal" \| "reverse"`                        | `"normal"`                        | Starting direction of the marquee.                                         |
| `easing`                   | `(progress: number) => number`                 | `-`                               | Remaps each item's normalized progress along the path.                     |
| `slowdownOnHover`          | `boolean`                                      | `false`                           | Slows the marquee when the pointer hovers over an item.                    |
| `slowDownFactor`           | `number`                                       | `0.3`                             | Speed multiplier while an item is hovered.                                 |
| `slowDownSpringConfig`     | `SpringOptions`                                | `{ damping: 50, stiffness: 400 }` | Spring settings for changes in hover speed.                                |
| `useScrollVelocity`        | `boolean`                                      | `false`                           | Speeds up the marquee as the scroll velocity increases.                    |
| `scrollAwareDirection`     | `boolean`                                      | `false`                           | Changes the marquee direction to match the scroll direction.               |
| `scrollSpringConfig`       | `SpringOptions`                                | `{ damping: 50, stiffness: 400 }` | Spring settings for smoothing scroll velocity.                             |
| `scrollContainer`          | `HTMLElement \| null`                          | `Page`                            | Element to observe when a scroll option is enabled.                        |
| `draggable`                | `boolean`                                      | `false`                           | Lets users move the marquee by dragging horizontally.                      |
| `dragSensitivity`          | `number`                                       | `0.2`                             | Path progress in percentage points per pixel dragged.                      |
| `dragVelocityDecay`        | `number`                                       | `0.96`                            | Fraction of drag velocity kept per 60 Hz frame after release.              |
| `dragAwareDirection`       | `boolean`                                      | `false`                           | Continues in the last drag direction after release.                        |
| `grabCursor`               | `boolean`                                      | `false`                           | Shows grab and grabbing cursors when dragging is enabled.                  |
| `enableRollingZIndex`      | `boolean`                                      | `true`                            | Updates each item's stacking order as it moves along the path.             |
| `zIndexBase`               | `number`                                       | `1`                               | Starting z-index for items at the beginning of the path.                   |
| `zIndexRange`              | `number`                                       | `10`                              | Amount added to the base z-index over one path traversal.                  |
| `cssVariableInterpolation` | `readonly PathCssVariable[]`                   | `[]`                              | Each entry interpolates a CSS custom property from its start to end value. |

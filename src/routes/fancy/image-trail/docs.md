# Image Trail

A component that creates a trail effect on cursor/touch movement. Works also with videos, SVGs, or any type of HTML elements.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/image-trail.json
npm install motion-sv runed

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/image-trail.json
yarn add motion-sv runed

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/image-trail.json
pnpm add motion-sv runed

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/image-trail.json
bun add motion-sv runed
```

## Preview

```svelte
<script lang="ts">
  import {
    ImageTrail,
    ImageTrailItem,
  } from "#lib/components/fancy/image-trail/index.js";
  import { exampleImages } from "#lib/utils/demo-image.js";

  const images = [...exampleImages, ...exampleImages];
</script>

<div
  class="relative h-[620px] w-full overflow-hidden bg-white text-neutral-950"
>
  <ImageTrail
    threshold={80}
    keyframes={{ opacity: [0, 1, 1, 0], scale: [1, 1, 2] }}
    keyframesOptions={{ duration: 2 }}
    repeatChildren={1}
  >
    {#each images as image, index (`${image.url}-${index}`)}
      <ImageTrailItem>
        <div class="h-20 w-20 overflow-hidden sm:h-24 sm:w-28">
          <img
            src={image.url}
            alt={image.title}
            class="h-full w-full object-cover"
          />
        </div>
      </ImageTrailItem>
    {/each}
  </ImageTrail>
  <p
    data-slot="image-trail-preview-title"
    class="pointer-events-none absolute top-1/2 left-1/2 z-100 -translate-x-1/2 -translate-y-1/2 text-5xl sm:text-9xl"
  >
    ALBUMS
  </p>
</div>
```

## Examples

### 1. Non-image Elements

Trail items can contain SVG, video, images, or ordinary HTML.

```svelte
<script lang="ts">
  import {
    ImageTrail,
    ImageTrailItem,
  } from "#lib/components/fancy/image-trail/index.js";
  import { exampleImages } from "#lib/utils/demo-image.js";
</script>

<div
  class="relative h-[620px] w-full overflow-hidden bg-white text-neutral-950"
>
  <ImageTrail
    threshold={60}
    keyframes={{ opacity: [0, 1, 1, 0], scale: [1, 1, 0] }}
    keyframesOptions={{ duration: 1 }}
    repeatChildren={2}
  >
    <ImageTrailItem>
      <div class="aspect-square w-20 overflow-hidden bg-orange-500 sm:w-28">
        <img
          src={exampleImages[0].url}
          alt={exampleImages[0].title}
          class="h-full w-full object-cover"
        />
      </div>
    </ImageTrailItem>
    <ImageTrailItem>
      <svg
        class="h-28 w-20"
        viewBox="0 0 80 112"
        fill="none"
        aria-label="Abstract leaf"
      >
        <path
          d="M40 108C15 87 8 57 22 30C29 16 41 8 61 4C66 29 62 50 48 68C39 80 35 92 40 108Z"
          fill="#f97316"
        />
        <path
          d="M40 104C38 74 44 46 59 15"
          stroke="#111827"
          stroke-width="3"
        />
      </svg>
    </ImageTrailItem>
    <ImageTrailItem>
      <div class="aspect-[9/16] w-20 overflow-hidden sm:w-28">
        <video
          src="https://cdn.cosmos.so/96ae0b34-289d-489d-94a1-c68925ddd3a9.mp4"
          class="h-full w-full object-cover"
          autoplay
          muted
          playsinline
          loop
        ></video>
      </div>
    </ImageTrailItem>
    <ImageTrailItem>
      <div
        class="grid aspect-video w-28 place-items-center border border-black bg-white p-2 text-center text-sm sm:w-36 sm:text-base"
      >
        Just a simple div
      </div>
    </ImageTrailItem>
  </ImageTrail>
  <p
    class="pointer-events-none absolute top-4 left-6 z-100 font-medium sm:text-lg"
  >
    Move your cursor
  </p>
</div>
```

## Usage

```svelte
<script lang="ts">
  import {
    ImageTrail,
    ImageTrailItem,
  } from "#lib/components/fancy/image-trail/index.js";
</script>

<ImageTrail threshold={80} class="h-96">
  <ImageTrailItem>
    <img src="/image.jpg" alt="" class="h-24 w-24 object-cover" />
  </ImageTrailItem>
</ImageTrail>
```

## Props

### ImageTrail

| Prop                             | Type                                             | Default        | Description                                                                |
| -------------------------------- | ------------------------------------------------ | -------------- | -------------------------------------------------------------------------- |
| `children`                       | `Snippet`                                        | `required`     | One or more ImageTrailItem components to cycle through.                    |
| `as`                             | `keyof SvelteHTMLElements`                       | `"div"`        | HTML element used for the trail container.                                 |
| `threshold`                      | `number`                                         | `100`          | Pointer travel distance required before showing the next item.             |
| `intensity`                      | `number`                                         | `0.3`          | Interpolation strength used to smooth item positions.                      |
| `keyframes`                      | `DOMKeyframesDefinition`                         | `-`            | Opacity, scale, rotation, or other keyframes applied to each trail item.   |
| `keyframesOptions`               | `AnimationOptions`                               | `-`            | Timing options applied to the item animation.                              |
| `trailElementAnimationKeyframes` | `{ x?: AnimationOptions; y?: AnimationOptions }` | `-`            | Independent motion settings for the item's horizontal and vertical travel. |
| `repeatChildren`                 | `number`                                         | `3`            | Number of times the supplied item sequence is repeated.                    |
| `baseZIndex`                     | `number`                                         | `0`            | Base z-index added to every generated trail item.                          |
| `zIndexDirection`                | `"new-on-top" \| "old-on-top"`                   | `"new-on-top"` | Controls whether newer or older trail items appear above the others.       |
| `class`                          | `ClassValue`                                     | `-`            | Classes merged onto the trail container.                                   |

### ImageTrailItem

| Prop       | Type                       | Default    | Description                                                  |
| ---------- | -------------------------- | ---------- | ------------------------------------------------------------ |
| `children` | `Snippet`                  | `required` | Image, video, SVG, or HTML content rendered as a trail item. |
| `as`       | `keyof SvelteHTMLElements` | `"div"`    | HTML element used for the trail item wrapper.                |
| `class`    | `ClassValue`               | `-`        | Classes merged onto the trail item wrapper.                  |

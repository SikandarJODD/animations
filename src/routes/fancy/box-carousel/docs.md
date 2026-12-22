# Box Carousel

A 3D carousel component that displays items in a rotating box/cube layout with drag support and smooth animations.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/box-carousel.json
npm install motion-sv runed

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/box-carousel.json
yarn add motion-sv runed

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/box-carousel.json
pnpm add motion-sv runed

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/box-carousel.json
bun add motion-sv runed
```

## Preview

```svelte
<script lang="ts">
  import { Bug, BugOff } from "@lucide/svelte";
  import {
    BoxCarousel,
    type BoxCarouselRef,
    type CarouselItem,
  } from "#lib/components/fancy/box-carousel/index.js";
  import { MediaQuery } from "svelte/reactivity";

  const carouselItems: CarouselItem[] = [
    {
      id: "1",
      type: "image",
      src: "https://cdn.cosmos.so/778d0640-d4b8-45b4-8bbe-862e759c231d?format=jpeg",
      alt: "Blurry poster",
    },
    {
      id: "2",
      type: "image",
      src: "https://cdn.cosmos.so/27ac2696-1f2b-498e-8d3d-11f2dd358ab9?format=jpeg",
      alt: "Abstract blurry figure",
    },
    {
      id: "3",
      type: "image",
      src: "https://cdn.cosmos.so/c48b739d-202d-4340-ab6b-afa34f0d7142?format=jpeg",
      alt: "Long exposure photo of a person",
    },
    {
      id: "4",
      type: "image",
      src: "https://cdn.cosmos.so/5332f9ac-7823-4635-871d-d4b3032e1c62?format=jpeg",
      alt: "Blurry portrait photo of a person",
    },
    {
      id: "5",
      type: "image",
      src: "https://cdn.cosmos.so/d9ed937e-7c3b-4f64-a4f3-708d639f13a1?format=jpeg",
      alt: "Long exposure shots with multiple people",
    },
    {
      id: "6",
      type: "image",
      src: "https://cdn.cosmos.so/33b43e2a-da66-42d9-a0b1-08165d80b0aa?format=jpeg",
      alt: "Close-up blurry photo of a person poster",
    },
    {
      id: "7",
      type: "image",
      src: "https://cdn.cosmos.so/40342df7-2ea2-4297-add2-fe17cdc62551?format=jpeg",
      alt: "Long exposure shot of a motorcyclist",
    },
  ];

  let carousel: BoxCarouselRef;
  let debug = $state(false);
  let isSmallScreen = new MediaQuery("(max-width: 767px)");
  let width = $derived(isSmallScreen.current ? 200 : 350);
  let height = $derived(isSmallScreen.current ? 150 : 250);
</script>

<div
  class="relative flex min-h-150 w-full items-center justify-center overflow-hidden bg-[#fefefe] p-6 text-neutral-500"
>
  <button
    type="button"
    onclick={() => (debug = !debug)}
    class="absolute top-4 left-4 cursor-pointer rounded-full border border-black p-1.5 text-black transition-colors duration-300 hover:bg-gray-100 active:scale-95"
    title={debug ? "Debug Mode: ON" : "Debug Mode: OFF"}
    aria-label={debug ? "Turn debug mode off" : "Turn debug mode on"}
  >
    {#if debug}
      <Bug size={12} />
    {:else}
      <BugOff size={12} />
    {/if}
  </button>

  <div class="space-y-24">
    <div class="flex justify-center pt-20">
      <BoxCarousel
        bind:this={carousel}
        items={carouselItems}
        {width}
        {height}
        direction="right"
        {debug}
        enableDrag
        perspective={1000}
      />
    </div>

    <div class="flex justify-center gap-2">
      <button
        type="button"
        onclick={() => carousel.prev()}
        class="cursor-pointer rounded-full border border-black px-2 py-0.5 text-xs text-black transition-colors duration-300 hover:bg-gray-100 active:scale-95"
      >
        Prev
      </button>
      <button
        type="button"
        onclick={() => carousel.next()}
        class="cursor-pointer rounded-full border border-black px-2 py-0.5 text-xs text-black transition-colors duration-300 hover:bg-gray-100 active:scale-95"
      >
        Next
      </button>
    </div>
  </div>
</div>
```

## Examples

### 1. Auto Play

Rotate through the carousel automatically on a timed interval.

```svelte
<script lang="ts">
  import { Bug, BugOff } from "@lucide/svelte";
  import {
    BoxCarousel,
    type CarouselItem,
  } from "#lib/components/fancy/box-carousel/index.js";
  import { MediaQuery } from "svelte/reactivity";

  const carouselItems: CarouselItem[] = [
    {
      id: "1",
      type: "image",
      src: "https://cdn.cosmos.so/778d0640-d4b8-45b4-8bbe-862e759c231d?format=jpeg",
      alt: "Blurry poster",
    },
    {
      id: "2",
      type: "image",
      src: "https://cdn.cosmos.so/27ac2696-1f2b-498e-8d3d-11f2dd358ab9?format=jpeg",
      alt: "Abstract blurry figure",
    },
    {
      id: "3",
      type: "image",
      src: "https://cdn.cosmos.so/c48b739d-202d-4340-ab6b-afa34f0d7142?format=jpeg",
      alt: "Long exposure photo of a person",
    },
    {
      id: "4",
      type: "image",
      src: "https://cdn.cosmos.so/5332f9ac-7823-4635-871d-d4b3032e1c62?format=jpeg",
      alt: "Blurry portrait photo of a person",
    },
    {
      id: "5",
      type: "image",
      src: "https://cdn.cosmos.so/d9ed937e-7c3b-4f64-a4f3-708d639f13a1?format=jpeg",
      alt: "Long exposure shots with multiple people",
    },
    {
      id: "6",
      type: "image",
      src: "https://cdn.cosmos.so/33b43e2a-da66-42d9-a0b1-08165d80b0aa?format=jpeg",
      alt: "Close-up blurry photo of a person poster",
    },
    {
      id: "7",
      type: "image",
      src: "https://cdn.cosmos.so/40342df7-2ea2-4297-add2-fe17cdc62551?format=jpeg",
      alt: "Long exposure shot of a motorcyclist",
    },
  ];

  let debug = $state(false);
  let isSmallScreen = new MediaQuery("(max-width: 767px)");
  let width = $derived(isSmallScreen.current ? 200 : 350);
  let height = $derived(isSmallScreen.current ? 150 : 250);
</script>

<div
  class="relative flex min-h-125 w-full items-center justify-center overflow-hidden bg-[#fefefe] p-6 text-neutral-500"
>
  <button
    type="button"
    onclick={() => (debug = !debug)}
    class="absolute top-4 left-4 cursor-pointer rounded-full border border-black p-1.5 text-black transition-colors duration-300 hover:bg-gray-100 active:scale-95"
    title={debug ? "Debug Mode: ON" : "Debug Mode: OFF"}
    aria-label={debug ? "Turn debug mode off" : "Turn debug mode on"}
  >
    {#if debug}
      <Bug size={12} />
    {:else}
      <BugOff size={12} />
    {/if}
  </button>

  <BoxCarousel
    items={carouselItems}
    {width}
    {height}
    direction="top"
    autoPlay
    autoPlayInterval={1500}
    {debug}
    enableDrag
    perspective={1000}
  />
</div>
```

### 2. Mixed Media Support

Display images and autoplaying videos together in the same rotating carousel.

```svelte
<script lang="ts">
  import {
    BoxCarousel,
    type CarouselItem,
  } from "#lib/components/fancy/box-carousel/index.js";
  import { MediaQuery } from "svelte/reactivity";
  import { fade } from "svelte/transition";

  const carouselItems: CarouselItem[] = [
    {
      id: "1",
      type: "video",
      src: "https://cdn.cosmos.so/3fe9c8a8-b562-4090-a5ac-5bbdf655a938.mp4",
      alt: "@portalsandpaths",
    },
    {
      id: "2",
      type: "video",
      src: "https://cdn.cosmos.so/594e87df-e8ca-4d03-8137-f78b5dab6793.mp4",
      alt: "@studio.size",
    },
    {
      id: "3",
      type: "image",
      src: "https://cdn.cosmos.so/92162e2e-abf6-4b98-a557-bfe25a336608?format=jpeg",
      alt: "@david_wise",
    },
    {
      id: "4",
      type: "video",
      src: "https://cdn.cosmos.so/aae0a1e6-d03d-43ae-aa7f-21627a950730.mp4",
      alt: "@svenvranjes",
    },
    {
      id: "5",
      type: "image",
      src: "https://cdn.cosmos.so/7a5f1a73-ca73-466b-afaf-2b3d0639aa1a?format=jpeg",
      alt: "@deconstructie",
    },
  ];

  let currentIndex = $state(0);
  let isSmallScreen = new MediaQuery("(max-width: 767px)");
  let width = $derived(isSmallScreen.current ? 200 : 350);
  let height = $derived(isSmallScreen.current ? 150 : 250);
</script>

<div
  class="flex min-h-150 w-full items-center justify-center overflow-hidden bg-[#fefefe] p-6 text-neutral-500"
>
  <div class="space-y-20">
    <div class="flex justify-center">
      <BoxCarousel
        items={carouselItems}
        {width}
        {height}
        direction="right"
        onIndexChange={(index) => (currentIndex = index)}
        enableDrag
        perspective={1000}
      />
    </div>

    <div class="flex w-full items-start justify-center">
      {#key currentIndex}
        <span class="rounded-xl bg-gray-200 px-3 py-1.5 text-sm text-black">
          {carouselItems[currentIndex]?.alt}
        </span>
      {/key}
    </div>
  </div>
</div>
```

## Usage

```svelte
<script lang="ts">
  import {
    BoxCarousel,
    type CarouselItem,
  } from "#lib/components/fancy/box-carousel/index.js";

  const items: CarouselItem[] = [
    { id: "one", type: "image", src: "/images/one.jpg", alt: "First slide" },
    { id: "two", type: "image", src: "/images/two.jpg", alt: "Second slide" },
  ];
</script>

<BoxCarousel {items} width={480} height={320} enableDrag />
```

## Props

| Prop               | Type                                     | Default    | Description                                                   |
| ------------------ | ---------------------------------------- | ---------- | ------------------------------------------------------------- |
| `items`            | `CarouselItem[]`                         | `required` | Images or videos displayed by the carousel.                   |
| `width`            | `number`                                 | `required` | Width of the carousel in pixels.                              |
| `height`           | `number`                                 | `required` | Height of the carousel in pixels.                             |
| `class`            | `ClassValue`                             | `-`        | Classes merged onto the carousel container.                   |
| `debug`            | `boolean`                                | `false`    | Shows translucent, labelled faces instead of media.           |
| `perspective`      | `number`                                 | `600`      | Perspective depth in pixels.                                  |
| `direction`        | `"top" \| "bottom" \| "left" \| "right"` | `"left"`   | Direction in which the carousel rotates to the next item.     |
| `transition`       | `ValueAnimationTransition<number>`       | `-`        | Motion transition used for programmatic carousel rotations.   |
| `snapTransition`   | `ValueAnimationTransition<number>`       | `-`        | Motion transition used to settle the carousel after dragging. |
| `dragSpring`       | `SpringConfig`                           | `-`        | Spring settings applied while dragging the carousel.          |
| `autoPlay`         | `boolean`                                | `false`    | Advances through the carousel automatically.                  |
| `autoPlayInterval` | `number`                                 | `3000`     | Time in milliseconds between automatic rotations.             |
| `onIndexChange`    | `(index: number) => void`                | `-`        | Called after the active item index changes.                   |
| `enableDrag`       | `boolean`                                | `true`     | Enables pointer and touch dragging.                           |
| `dragSensitivity`  | `number`                                 | `0.5`      | Multiplier applied to pointer movement while dragging.        |
| `onkeydown`        | `(event: KeyboardEvent) => void`         | `-`        | Keyboard event handler forwarded from the carousel container. |
| `onmousedown`      | `(event: MouseEvent) => void`            | `-`        | Mouse-down handler called alongside the drag interaction.     |
| `ontouchstart`     | `(event: TouchEvent) => void`            | `-`        | Touch-start handler called alongside the drag interaction.    |

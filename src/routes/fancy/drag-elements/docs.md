# Drag Elements

Drag any HTML element — image, div, video — around freely in a container.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/drag-elements.json
npm install motion-sv runed

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/drag-elements.json
yarn add motion-sv runed

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/drag-elements.json
pnpm add motion-sv runed

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/drag-elements.json
bun add motion-sv runed
```

## Preview

```svelte
<script lang="ts">
  import { DragElements } from "#lib/components/fancy/drag-elements/index.js";
  import { exampleImages } from "#lib/utils/demo-image.js";

  const photos = exampleImages.slice(0, 6).map((image, index) => ({
    ...image,
    rotation: [-8, 5, -3, 9, -6, 4][index],
  }));
</script>

<div
  class="relative h-150 w-full overflow-hidden bg-[#eeeeee] text-neutral-900"
>
  <h2
    class="absolute top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2 text-center text-xl uppercase sm:text-3xl"
  >
    all your <span class="font-bold">memories.</span>
  </h2>

  <DragElements items={photos} dragMomentum={false}>
    {#snippet children(photo)}
      <figure
        class="w-28 bg-white p-3 pb-8 shadow-2xl sm:w-36"
        style:transform={`rotate(${photo.rotation}deg)`}
      >
        <img
          src={photo.url}
          alt={photo.title}
          class="aspect-[4/5] w-full object-cover"
          draggable="false"
        />
      </figure>
    {/snippet}
  </DragElements>
</div>
```

## Examples

### 1. Drag Momentum

Let dragged labels keep moving after release and bounce within the container.

```svelte
<script lang="ts">
  import { DragElements } from "#lib/components/fancy/drag-elements/index.js";

  const labels = [
    { text: "super fun ✿", rotation: -2 },
    { text: "funky time! ✴", rotation: 2 },
    { text: "awesome ✺", rotation: -4 },
  ];
</script>

<div class="h-125 w-full overflow-hidden bg-[#1f464d] text-[#1f464d]">
  <DragElements items={labels} dragMomentum>
    {#snippet children(label)}
      <div
        class="w-max rounded-full bg-[#e794da] px-6 py-3 text-2xl whitespace-nowrap shadow-lg sm:px-8 sm:py-4 sm:text-4xl"
        style:transform={`rotate(${label.rotation}deg)`}
      >
        {label.text}
      </div>
    {/snippet}
  </DragElements>
</div>
```

## Usage

```svelte
<script lang="ts">
  import { DragElements } from "#lib/components/fancy/drag-elements/index.js";

  const labels = ["Move me", "Drag me", "Throw me"];
</script>

<div class="h-96 overflow-hidden">
  <DragElements items={labels} dragMomentum>
    {#snippet children(label)}
      <div
        class="w-max rounded-full bg-pink-300 px-5 py-3 text-black shadow-lg"
      >
        {label}
      </div>
    {/snippet}
  </DragElements>
</div>
```

## Props

| Prop              | Type                   | Default                                        | Description                                                          |
| ----------------- | ---------------------- | ---------------------------------------------- | -------------------------------------------------------------------- |
| `items`           | `T[]`                  | `required`                                     | Data items used to create the draggable elements.                    |
| `children`        | `Snippet<[T, number]>` | `required`                                     | Snippet that renders each item and receives its index.               |
| `dragElastic`     | `DragElastic`          | `0.5`                                          | Elastic movement allowed beyond the drag constraints.                |
| `dragConstraints` | `DragConstraints`      | `-`                                            | Custom drag bounds; defaults to the component container.             |
| `dragMomentum`    | `boolean`              | `true`                                         | Keeps the element moving after it is released.                       |
| `dragTransition`  | `DragTransition`       | `{ bounceStiffness: 200, bounceDamping: 300 }` | Physics options for momentum and boundary bounce.                    |
| `dragPropagation` | `boolean`              | `true`                                         | Allows drag gestures to propagate through nested draggable elements. |
| `selectedOnTop`   | `boolean`              | `true`                                         | Moves the active element above its siblings while dragging.          |
| `class`           | `ClassValue`           | `undefined`                                    | Classes merged onto the drag constraint container.                   |

# Float

Make any element gently float and rotate in three dimensions.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/float.json
npm install motion-sv runed

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/float.json
yarn add motion-sv runed

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/float.json
pnpm add motion-sv runed

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/float.json
bun add motion-sv runed
```

## Preview

```svelte
<script lang="ts">
  import { Float } from "#lib/components/fancy/float/index.js";
  import { exampleImages } from "#lib/utils/demo-image.js";
  import { motion, useReducedMotion } from "motion-sv";

  const reducedMotion = useReducedMotion();
  const album = exampleImages[4];
</script>

<div
  class="flex h-150 w-full flex-col items-center justify-center bg-white text-neutral-900 dark:bg-neutral-950 dark:text-white"
>
  <motion.div
    initial={reducedMotion.current ? false : { opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: reducedMotion.current ? 0 : 0.25,
      delay: 0.5,
      ease: "easeOut",
    }}
  >
    <Float>
      <a
        href={album.link}
        class="block size-32 overflow-hidden shadow-2xl motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:scale-105 sm:size-40 md:size-48"
      >
        <img
          src={album.url}
          alt={album.title}
          class="size-full object-cover"
        />
      </a>
    </Float>
  </motion.div>

  <motion.h2
    class="z-10 pt-8 text-xl uppercase sm:pt-12 sm:text-3xl md:pt-16 md:text-4xl"
    initial={reducedMotion.current ? false : { opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: reducedMotion.current ? 0 : 0.25,
      delay: 0.7,
      ease: "easeOut",
    }}
  >
    Album of the week
  </motion.h2>
</div>
```

## Examples

### 1. Float Offset

Desynchronize multiple elements with individual offsets, amplitudes, and speeds.

```svelte
<script lang="ts">
  import { Float } from "#lib/components/fancy/float/index.js";

  const labels = [
    { text: "motion-sv", position: "top-[10%] left-[8%]" },
    { text: "svelte", position: "top-[18%] left-[65%]" },
    { text: "runed", position: "top-[38%] left-[22%]" },
    { text: "matter-js", position: "top-[48%] left-[72%]" },
    { text: "tailwindcss", position: "top-[68%] left-[12%]" },
    { text: "bits-ui", position: "top-[78%] left-[58%]" },
    { text: "shadcn-svelte", position: "top-[88%] left-[30%]" },
    { text: "lenis", position: "top-[8%] left-[42%]" },
    { text: "lucide-svelte", position: "top-[58%] left-[40%]" },
  ] as const;
</script>

<div
  class="relative h-125 w-full overflow-hidden bg-white dark:bg-neutral-950"
>
  {#each labels as label, index (label.text)}
    <Float
      timeOffset={index * 0.8}
      amplitude={[
        15 + (index % 3) * 5,
        25 + (index % 4) * 7,
        20 + (index % 2) * 10,
      ]}
      rotationRange={[
        10 + (index % 2) * 5,
        12 + (index % 3) * 3,
        5 + (index % 2) * 2,
      ]}
      speed={0.3 + (index % 4) * 0.1}
      class={`absolute ${label.position} cursor-pointer text-base font-light text-[#0015ff] hover:underline sm:text-xl md:text-2xl`}
    >
      <p>{label.text}</p>
    </Float>
  {/each}
</div>
```

## Usage

```svelte
<script lang="ts">
  import { Float } from "#lib/components/fancy/float/index.js";
</script>

<Float speed={0.5} amplitude={[10, 30, 30]} rotationRange={[15, 15, 7.5]}>
  <div class="size-40 rounded-2xl bg-blue-600"></div>
</Float>
```

## Props

| Prop            | Type                       | Default         | Description                                                    |
| --------------- | -------------------------- | --------------- | -------------------------------------------------------------- |
| `children`      | `Snippet`                  | `-`             | Element that receives the floating transform.                  |
| `speed`         | `number`                   | `0.5`           | Rate at which the floating motion advances.                    |
| `amplitude`     | `[number, number, number]` | `[10, 30, 30]`  | Maximum translation on the x, y, and z axes in pixels.         |
| `rotationRange` | `[number, number, number]` | `[15, 15, 7.5]` | Maximum rotation around the x, y, and z axes in degrees.       |
| `timeOffset`    | `number`                   | `0`             | Phase offset used to desynchronize multiple floating elements. |
| `class`         | `ClassValue`               | `undefined`     | Classes merged onto the animated wrapper.                      |

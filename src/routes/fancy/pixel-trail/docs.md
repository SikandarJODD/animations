# Pixel Trail

A pixelated trail effect that recolors grid pixels as you move your cursor.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/pixel-trail.json

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/pixel-trail.json

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/pixel-trail.json

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/pixel-trail.json
```

## Preview

```svelte
<script lang="ts">
  import { PixelTrail } from "#lib/components/fancy/pixel-trail/index.js";
</script>

<div>
  <div class="flex h-80 w-dvw flex-col bg-black text-white md:h-120">
    <div class="absolute inset-0 z-0">
      <PixelTrail
        fadeDuration={700}
        class="cursor-none"
        pixelClass="bg-white"
      />
    </div>

    <div class="flex h-full w-full flex-col items-center justify-center">
      <h2 class="font-figtree text-3xl uppercase sm:text-5xl">
        Svelte Fancy Components
      </h2>
      <p class="mt-4 pt-0.5 text-xs sm:pt-2 sm:text-base md:text-xl">
        Make the web fun again.
      </p>
    </div>
  </div>
</div>
```

## Examples

### 1. Without Fading

If you set the fadeDuration prop to 0, and increase the delay prop, you can create a trail effect that doesn't fade.

```svelte
<script>
  import { PixelTrail } from "#lib/components/fancy/pixel-trail/index.js";
</script>

<div class="flex h-dvh w-dvw flex-col overflow-hidden">
  <img
    src="https://images.unsplash.com/photo-1562016600-ece13e8ba570?q=80&w=2838&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    alt="water surface"
    class="absolute inset-0 z-0 contrast-70"
  />
  <div class="absolute inset-0 z-1">
    <PixelTrail
      pixelSize={20}
      delay={130}
      fadeDuration={0}
      pixelClass="bg-[#f1ff76]"
    />
  </div>

  <ul
    class="z-10 flex w-full items-center justify-between space-x-6 px-6 py-4 text-2xl font-bold text-[#f1ff76] md:text-4xl"
  >
    <a href="/">WATER SUPPLY CO.</a>
    <a
      href="/"
      class="cursor-pointer font-bold text-[#f1ff76] uppercase hover:underline"
    >
      Menu
    </a>
  </ul>
  <div class="z-0 mx-6 mt-12 text-6xl text-[#f1ff76]">
    <div class="flex flex-row items-center">
      <h2 class="font-tiny5 text-6xl uppercase md:text-9xl">100%</h2>
      <h2 class="ml-4 text-5xl md:ml-8 md:text-8xl">purity</h2>
    </div>
    <p class="mt-3 text-base md:text-3xl">
      {"we deliver more than just hydration — we offer nature's purest refreshment, untouched by modern contaminants. Our water is sourced from deep, protected aquifers and naturally filtered through ancient rock layers, with unmatched clarity and taste."}
    </p>
  </div>
</div>
```

### 2. Pixel Circle

You can create a pixel circle effect by setting the pixelClass prop to a class that has a border-radius of 50%.

```svelte
<script lang="ts">
  import { PixelTrail } from "#lib/components/fancy/pixel-trail/index.js";
</script>

<div
  class="flex h-80 w-dvw flex-col bg-white text-white md:h-120 dark:bg-black"
>
  <div class="absolute inset-0 z-0">
    <PixelTrail fadeDuration={700} pixelClass="bg-orange-400 rounded-full" />
  </div>

  <div class="flex h-full w-full flex-col items-center justify-center">
    <h2 class="font-figtree text-primary text-3xl capitalize sm:text-5xl">
      Svelte Fancy Components
    </h2>
    <p
      class="text-primary mt-4 pt-0.5 text-xs sm:pt-2 sm:text-base md:text-xl"
    >
      Make the web fun again.
    </p>
  </div>
</div>
```

### 3. Customize Pixel Size and Color

You can customize the pixel size and color by setting the pixelSize and pixelClass props.

```svelte
<script lang="ts">
  import { PixelTrail } from "#lib/components/fancy/pixel-trail/index.js";
</script>

<div
  class="relative flex h-80 w-dvw flex-col bg-white text-white md:h-120 dark:bg-black"
>
  <div class="absolute inset-0 z-0">
    <!-- mask triangle using polygon -->
    <PixelTrail
      fadeDuration={700}
      class="cursor-none"
      pixelClass="bg-primary pixel-triangle"
    />
  </div>

  <div class="flex h-full w-full flex-col items-center justify-center">
    <h2
      class="font-figtree text-primary text-3xl font-semibold capitalize sm:text-5xl"
    >
      Deploy on Vercel
    </h2>
    <p
      class="text-primary mt-4 pt-0.5 text-xs sm:pt-2 sm:text-base md:text-xl"
    >
      Make the web fun again.
    </p>
  </div>
</div>

<style>
  :global(.pixel-triangle) {
    clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
  }
</style>
```

## Usage

```svelte
<script lang="ts">
  import { PixelTrail } from "#lib/components/fancy/pixel-trail/index.js";
</script>

<section
  class="relative h-80 overflow-hidden rounded-3xl bg-neutral-950 text-white"
>
  <PixelTrail
    pixelSize={24}
    fadeDuration={650}
    delay={80}
    class="z-10"
    pixelClass="bg-cyan-400"
  />

  <div
    class="pointer-events-none relative z-20 flex h-full flex-col justify-end p-8"
  >
    <p class="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
      Interactive field
    </p>
    <h2 class="mt-3 max-w-md text-4xl font-semibold tracking-tight">
      Move your pointer across the canvas.
    </h2>
  </div>
</section>
```

## Props

No documented props.

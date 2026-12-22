# Underline Animation

Add animated underlines to text with three hover-driven motion styles.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/underline-animation.json
npm install motion-sv runed

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/underline-animation.json
yarn add motion-sv runed

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/underline-animation.json
pnpm add motion-sv runed

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/underline-animation.json
bun add motion-sv runed
```

## Preview

```svelte
<script lang="ts">
  import {
    CenterUnderline,
    ComesInGoesOutUnderline,
    GoesOutComesInUnderline,
  } from "#lib/components/fancy/underline-animation/index.js";
</script>

<div class="flex h-100 w-full flex-col items-center justify-center bg-white">
  <div
    class="font-overused-grotesk flex h-full flex-row items-start gap-8 py-20 text-sm text-[#0015ff] uppercase sm:text-lg md:text-xl lg:text-2xl"
  >
    <div>Contact</div>
    <ul class="flex h-full flex-col gap-1">
      <li>
        <CenterUnderline as="a" href="https://www.linkedin.com"
          >LinkedIn</CenterUnderline
        >
      </li>
      <li>
        <ComesInGoesOutUnderline
          as="a"
          href="https://www.instagram.com"
          direction="right"
        >
          Instagram
        </ComesInGoesOutUnderline>
      </li>
      <li>
        <ComesInGoesOutUnderline as="a" href="https://x.com" direction="left">
          X (Twitter)
        </ComesInGoesOutUnderline>
      </li>
      <li class="pt-12">
        <ul class="flex flex-col gap-1">
          <li>
            <GoesOutComesInUnderline
              as="a"
              href="mailto:fancy@fancy.dev"
              direction="left"
            >
              fancy@fancy.dev
            </GoesOutComesInUnderline>
          </li>
          <li>
            <GoesOutComesInUnderline
              as="a"
              href="mailto:hello@fancy.dev"
              direction="right"
            >
              hello@fancy.dev
            </GoesOutComesInUnderline>
          </li>
        </ul>
      </li>
    </ul>
  </div>
</div>
```

## Examples

### 1. Default Example

```svelte
<script lang="ts">
  import {
    CenterUnderline,
    ComesInGoesOutUnderline,
    GoesOutComesInUnderline,
  } from "#lib/components/fancy/underline-animation/index.js";
</script>

<div class="flex h-100 w-full flex-col items-center justify-center bg-white">
  <div
    class="font-overused-grotesk flex h-full flex-row items-start gap-8 py-20 text-sm text-[#0015ff] uppercase sm:text-lg md:text-xl lg:text-2xl"
  >
    <div>Contact</div>
    <ul class="flex h-full flex-col gap-1">
      <li>
        <CenterUnderline as="a" href="https://www.linkedin.com"
          >LinkedIn</CenterUnderline
        >
      </li>
      <li>
        <ComesInGoesOutUnderline
          as="a"
          href="https://www.instagram.com"
          direction="right"
        >
          Instagram
        </ComesInGoesOutUnderline>
      </li>
      <li>
        <ComesInGoesOutUnderline as="a" href="https://x.com" direction="left">
          X (Twitter)
        </ComesInGoesOutUnderline>
      </li>
      <li class="pt-12">
        <ul class="flex flex-col gap-1">
          <li>
            <GoesOutComesInUnderline
              as="a"
              href="mailto:fancy@fancy.dev"
              direction="left"
            >
              fancy@fancy.dev
            </GoesOutComesInUnderline>
          </li>
          <li>
            <GoesOutComesInUnderline
              as="a"
              href="mailto:hello@fancy.dev"
              direction="right"
            >
              hello@fancy.dev
            </GoesOutComesInUnderline>
          </li>
        </ul>
      </li>
    </ul>
  </div>
</div>
```

## Usage

```svelte
<script lang="ts">
  import {
    CenterUnderline,
    ComesInGoesOutUnderline,
    GoesOutComesInUnderline,
  } from "#lib/components/fancy/underline-animation/index.js";
</script>

<CenterUnderline as="a" href="/about">Center underline</CenterUnderline>
<ComesInGoesOutUnderline direction="left"
  >Comes in, goes out</ComesInGoesOutUnderline
>
<GoesOutComesInUnderline direction="right"
  >Goes out, comes in</GoesOutComesInUnderline
>
```

## Props

### Shared props

| Prop                    | Type                       | Default     | Description                                             |
| ----------------------- | -------------------------- | ----------- | ------------------------------------------------------- |
| `children`              | `Snippet`                  | `required`  | Text or content displayed inside the underline wrapper. |
| `as`                    | `keyof SvelteHTMLElements` | `"span"`    | Element rendered by the component.                      |
| `class`                 | `ClassValue`               | `undefined` | Classes merged onto the wrapper.                        |
| `underlineHeightRatio`  | `number`                   | `0.1`       | Underline thickness relative to the font size.          |
| `underlinePaddingRatio` | `number`                   | `0.01`      | Distance from the text relative to the font size.       |
| `transition`            | `Transition`               | `-`         | Motion transition used by the underline.                |

### Directional variants

| Prop        | Type                | Default  | Description                                                            |
| ----------- | ------------------- | -------- | ---------------------------------------------------------------------- |
| `direction` | `"left" \| "right"` | `"left"` | Starting side for ComesInGoesOutUnderline and GoesOutComesInUnderline. |

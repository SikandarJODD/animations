# Circling Elements

A component that animates elements around a circular path.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/circling-elements.json
npm install motion-sv

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/circling-elements.json
yarn add motion-sv

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/circling-elements.json
pnpm add motion-sv

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/circling-elements.json
bun add motion-sv
```

## Preview

```svelte
<script lang="ts">
  import { CirclingElements } from "#lib/components/fancy/circling-elements/index.js";
  import { MediaQuery } from "svelte/reactivity";

  const isSmallScreen = new MediaQuery("(max-width: 767px)");
  const radius = $derived(isSmallScreen.current ? 80 : 120);
</script>

<div
  class="flex h-125 w-full items-center justify-center overflow-hidden bg-[#efefef]"
>
  <CirclingElements
    items={[
      firstImage,
      secondImage,
      thirdImage,
      fourthImage,
      fifthImage,
      sixthImage,
      seventhImage,
      eighthImage,
    ]}
    {radius}
    duration={10}
    easing="linear"
    pauseOnHover
  />
</div>

{#snippet image(src: string, alt: string)}
  <div
    class="size-20 cursor-pointer transition-transform duration-200 ease-out hover:scale-125 md:size-28"
  >
    <img {src} {alt} class="size-full object-cover" />
  </div>
{/snippet}

{#snippet firstImage()}
  {@render image(
    "https://images.unsplash.com/photo-1727341554370-80e0fe9ad082?q=80&w=2276&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "A Black and White Photo of a Woman Brushing Her Teeth"
  )}
{/snippet}

{#snippet secondImage()}
  {@render image(
    "https://images.unsplash.com/photo-1640680608781-2e4199dd1579?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "Neon Palm"
  )}
{/snippet}

{#snippet thirdImage()}
  {@render image(
    "https://images.unsplash.com/photo-1726083085160-feeb4e1e5b00?q=80&w=3024&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "A blurry photo of a crowd of people"
  )}
{/snippet}

{#snippet fourthImage()}
  {@render image(
    "https://images.unsplash.com/photo-1562016600-ece13e8ba570?q=80&w=2838&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "Rippling Crystal Blue Water"
  )}
{/snippet}

{#snippet fifthImage()}
  {@render image(
    "https://images.unsplash.com/photo-1624344965199-ed40391d20f2?q=80&w=2960&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "Mann im schwarzen Hemd unter blauem Himmel"
  )}
{/snippet}

{#snippet sixthImage()}
  {@render image(
    "https://images.unsplash.com/photo-1689553079282-45df1b35741b?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "A women with a flower crown on her head"
  )}
{/snippet}

{#snippet seventhImage()}
  {@render image(
    "https://images.unsplash.com/photo-1721968317938-cf8c60fccd1a?q=80&w=2728&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "A blurry photo of white flowers in a field"
  )}
{/snippet}

{#snippet eighthImage()}
  {@render image(
    "https://images.unsplash.com/photo-1677338354108-223e807fb1bd?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "A table topped with two wine glasses and plates"
  )}
{/snippet}
```

## Examples

### 1. Easing and Direction

Reverse the orbit and use a custom cubic-bezier easing curve.

```svelte
<script lang="ts">
  import { CirclingElements } from "#lib/components/fancy/circling-elements/index.js";
  import { MediaQuery } from "svelte/reactivity";

  const isSmallScreen = new MediaQuery("(max-width: 767px)");
  const radius = $derived(isSmallScreen.current ? 100 : 180);
</script>

<div
  class="relative flex h-125 w-full items-center justify-center overflow-hidden bg-[#efefef]"
>
  <CirclingElements
    items={[
      firstImage,
      secondImage,
      thirdImage,
      fourthImage,
      fifthImage,
      sixthImage,
      seventhImage,
      eighthImage,
      firstImage,
      secondImage,
      thirdImage,
      fourthImage,
      fifthImage,
      sixthImage,
      seventhImage,
      eighthImage,
    ]}
    {radius}
    duration={8}
    direction="reverse"
    easing="cubic-bezier(0.944, 0.008, 0.147, 1.002)"
  />
</div>

{#snippet image(src: string, alt: string)}
  <div
    class="size-20 cursor-pointer transition-transform duration-200 ease-out hover:scale-125 md:size-28"
  >
    <img {src} {alt} class="size-full object-cover shadow-2xl" />
  </div>
{/snippet}

{#snippet firstImage()}
  {@render image(
    "https://images.unsplash.com/photo-1727341554370-80e0fe9ad082?q=80&w=2276&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "A Black and White Photo of a Woman Brushing Her Teeth"
  )}
{/snippet}

{#snippet secondImage()}
  {@render image(
    "https://images.unsplash.com/photo-1640680608781-2e4199dd1579?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "Neon Palm"
  )}
{/snippet}

{#snippet thirdImage()}
  {@render image(
    "https://images.unsplash.com/photo-1726083085160-feeb4e1e5b00?q=80&w=3024&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "A blurry photo of a crowd of people"
  )}
{/snippet}

{#snippet fourthImage()}
  {@render image(
    "https://images.unsplash.com/photo-1562016600-ece13e8ba570?q=80&w=2838&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "Rippling Crystal Blue Water"
  )}
{/snippet}

{#snippet fifthImage()}
  {@render image(
    "https://images.unsplash.com/photo-1624344965199-ed40391d20f2?q=80&w=2960&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "Mann im schwarzen Hemd unter blauem Himmel"
  )}
{/snippet}

{#snippet sixthImage()}
  {@render image(
    "https://images.unsplash.com/photo-1689553079282-45df1b35741b?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "A women with a flower crown on her head"
  )}
{/snippet}

{#snippet seventhImage()}
  {@render image(
    "https://images.unsplash.com/photo-1721968317938-cf8c60fccd1a?q=80&w=2728&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "A blurry photo of white flowers in a field"
  )}
{/snippet}

{#snippet eighthImage()}
  {@render image(
    "https://images.unsplash.com/photo-1677338354108-223e807fb1bd?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "A table topped with two wine glasses and plates"
  )}
{/snippet}
```

## Usage

```svelte
<script lang="ts">
  import { CirclingElements } from "#lib/components/fancy/circling-elements/index.js";
</script>

<CirclingElements
  items={[first, second]}
  radius={120}
  duration={10}
  pauseOnHover
/>

{#snippet first()}<span>One</span>{/snippet}
{#snippet second()}<span>Two</span>{/snippet}
```

## Props

| Prop           | Type                    | Default     | Description                                                   |
| -------------- | ----------------------- | ----------- | ------------------------------------------------------------- |
| `items`        | `Snippet[]`             | `required`  | Elements distributed evenly around the circular path.         |
| `radius`       | `number`                | `100`       | Distance in pixels from the center to each element.           |
| `duration`     | `number`                | `10`        | Time in seconds for one complete orbit.                       |
| `easing`       | `string`                | `"linear"`  | CSS timing function used by the orbit animation.              |
| `direction`    | `"normal" \| "reverse"` | `"normal"`  | Direction in which the elements orbit.                        |
| `pauseOnHover` | `boolean`               | `false`     | Pauses every orbiting element while the component is hovered. |
| `class`        | `ClassValue`            | `undefined` | Classes merged onto the component wrapper.                    |

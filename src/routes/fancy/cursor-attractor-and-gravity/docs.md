# Cursor Attractor And Gravity

A set of wrapper components for creating physics-based attractors and gravity animations with Matter.js.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/cursor-attractor-and-gravity.json
npm install @types/matter-js matter-js motion-sv poly-decomp runed svg-path-commander

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/cursor-attractor-and-gravity.json
yarn add @types/matter-js matter-js motion-sv poly-decomp runed svg-path-commander

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/cursor-attractor-and-gravity.json
pnpm add @types/matter-js matter-js motion-sv poly-decomp runed svg-path-commander

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/cursor-attractor-and-gravity.json
bun add @types/matter-js matter-js motion-sv poly-decomp runed svg-path-commander
```

## Preview

```svelte
<script lang="ts">
  import {
    Gravity,
    MatterBody,
  } from "#lib/components/fancy/cursor-attractor-and-gravity/index.js";
  import { motion, useReducedMotion } from "motion-sv";

  const reducedMotion = useReducedMotion();
  const words = [
    { text: "we" },
    { text: "analyze" },
    { text: "millions", highlight: true },
    { text: "of", highlight: true },
    { text: "data", highlight: true },
    { text: "points", highlight: true },
    { text: "per" },
    { text: "second" },
    { text: "to" },
    { text: "provide" },
    { text: "you" },
    { text: "with" },
    { text: "the" },
    { text: "most" },
    { text: "accurate" },
    { text: "insights." },
  ];

  const particles = Array.from({ length: 72 }, (_, index) => ({
    size: 10 + ((index * 17) % 31),
    x: `${(index * 37) % 96}%`,
    y: `${(index * 61) % 92}%`,
  }));
</script>

<div
  class="relative flex h-150 w-full items-center justify-center overflow-hidden bg-white dark:bg-neutral-950"
>
  <Gravity
    attractorStrength={0}
    cursorStrength={0.0004}
    cursorFieldRadius={200}
    class="absolute inset-0"
  >
    {#each particles as particle, index (index)}
      <MatterBody
        matterBodyOptions={{ friction: 0.5, restitution: 0.2 }}
        x={particle.x}
        y={particle.y}
        bodyType="circle"
      >
        <div
          class="rounded-full bg-neutral-200 dark:bg-neutral-800"
          style:width={`${particle.size}px`}
          style:height={`${particle.size}px`}
        ></div>
      </MatterBody>
    {/each}
  </Gravity>

  <p
    class="z-10 flex w-full max-w-2xl flex-wrap justify-center px-8 text-center text-lg sm:text-xl"
  >
    {#each words as word, index (index)}
      <motion.span
        initial={reducedMotion.current ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: reducedMotion.current ? 0 : 0.5,
          delay: index * 0.05,
        }}
        class={`mr-1 ${word.highlight ? "text-[#0015ff]" : ""}`}
      >
        {word.text}
      </motion.span>
    {/each}
  </p>
</div>
```

## Examples

### 1. Cursor Repel

Repel a field of image bodies while gravity pulls them toward an attractor point.

```svelte
<script lang="ts">
  import {
    Gravity,
    MatterBody,
  } from "#lib/components/fancy/cursor-attractor-and-gravity/index.js";
  import { exampleImages } from "#lib/utils/demo-image.js";

  const portraits = Array.from({ length: 32 }, (_, index) => ({
    ...exampleImages[index % exampleImages.length],
    size: 28 + ((index * 13) % 34),
    x: `${4 + ((index * 29) % 58)}%`,
    y: `${4 + ((index * 47) % 38)}%`,
  }));
</script>

<div
  class="relative h-150 w-full overflow-hidden bg-white dark:bg-neutral-950"
>
  <p
    class="absolute top-1/2 right-8 z-10 -translate-y-1/2 text-2xl sm:right-16 sm:text-3xl"
  >
    join the <span class="font-calendas italic">community</span>
  </p>

  <Gravity
    attractorPoint={{ x: "33%", y: "50%" }}
    attractorStrength={0.0005}
    cursorStrength={-0.004}
    cursorFieldRadius={160}
  >
    {#each portraits as portrait, index (index)}
      <MatterBody
        matterBodyOptions={{ friction: 0.5, restitution: 0.2 }}
        x={portrait.x}
        y={portrait.y}
        bodyType="circle"
      >
        <img
          src={portrait.url}
          alt={portrait.title}
          class="rounded-full object-cover"
          style:width={`${portrait.size}px`}
          style:height={`${portrait.size}px`}
          draggable="false"
        />
      </MatterBody>
    {/each}
  </Gravity>
</div>
```

### 2. SVG Bodies

Use SVG paths as physics bodies and toggle the Matter.js debug renderer.

```svelte
<script lang="ts">
  import {
    Gravity,
    MatterBody,
  } from "#lib/components/fancy/cursor-attractor-and-gravity/index.js";

  let debug = $state(false);
  const shapes = [
    {
      width: 111,
      height: 108,
      viewBox: "0 0 111 108",
      path: "M19.9185 107.176L33.6145 66.472L0.5905 44.328H41.0385L55.5025 0.679993L70.2225 44.328L110.415 44.328L77.3905 66.472L91.3425 107.176L55.5025 81.192L19.9185 107.176Z",
    },
    {
      width: 152,
      height: 153,
      viewBox: "0 0 152 153",
      path: "M45.3648 152.4L41.7648 150.8L52.5648 100L1.76484 110.8L0.164844 107.2L41.7648 76.4L0.164844 46L1.76484 42.4L52.5648 52.8L41.7648 2.39999L45.3648 0.799989L76.1648 42.4L106.565 0.799989L110.165 2.39999L99.7648 52.8L150.165 42.4L151.765 46L110.165 76.4L151.765 107.2L150.165 110.8L99.7648 100L110.165 150.8L106.565 152.4L76.1648 110.8L45.3648 152.4Z",
    },
    {
      width: 99,
      height: 99,
      viewBox: "0 0 99 99",
      path: "M46.9325 98.376C45.0125 87.368 37.2045 73.544 22.3565 62.408C15.0605 56.904 7.6365 53.32 0.3405 51.784V46.408C14.8045 42.952 29.0125 33.224 38.1005 20.04C42.7085 13.384 45.6525 6.856 46.9325 0.0719986H52.3085C54.4845 13 64.4685 27.336 78.0365 36.936C84.6925 41.672 91.6045 44.872 98.6445 46.408V51.784C84.4365 54.728 67.9245 67.4 59.7325 80.328C55.6365 86.856 53.2045 92.872 52.3085 98.376H46.9325Z",
    },
  ] as const;

  const positions = [
    ["18%", "18%"],
    ["52%", "12%"],
    ["78%", "28%"],
    ["24%", "68%"],
    ["54%", "72%"],
    ["80%", "76%"],
  ] as const;

  const bodies = ["#0015ff", "#e794da"].flatMap((color, colorIndex) =>
    shapes.map((shape, shapeIndex) => ({
      ...shape,
      color,
      x: positions[colorIndex * shapes.length + shapeIndex][0],
      y: positions[colorIndex * shapes.length + shapeIndex][1],
      angle: shapeIndex === 2 ? 10 : 0,
    }))
  );
</script>

<div
  class="relative flex h-150 w-full items-center justify-center overflow-hidden bg-white dark:bg-neutral-950"
>
  <button
    type="button"
    onclick={() => (debug = !debug)}
    class="bg-background hover:bg-accent absolute top-4 left-4 z-20 cursor-pointer rounded-lg border px-4 py-2 text-xs"
  >
    {debug ? "Disable debug" : "Enable debug"}
  </button>
  <p class="z-10 text-2xl sm:text-3xl">fancy components</p>

  <Gravity
    attractorStrength={0}
    cursorStrength={0.0005}
    cursorFieldRadius={200}
    class="absolute inset-0"
    {debug}
  >
    {#each bodies as body (`${body.color}-${body.viewBox}`)}
      <MatterBody
        matterBodyOptions={{ friction: 0.5, restitution: 0.2 }}
        x={body.x}
        y={body.y}
        angle={body.angle}
        bodyType="svg"
      >
        <svg
          width={body.width}
          height={body.height}
          viewBox={body.viewBox}
          aria-hidden="true"
        >
          <path d={body.path} fill={body.color} />
        </svg>
      </MatterBody>
    {/each}
  </Gravity>
</div>
```

## Usage

```svelte
<script lang="ts">
  import {
    Gravity,
    MatterBody,
  } from "#lib/components/fancy/cursor-attractor-and-gravity/index.js";
</script>

<div class="relative h-96 overflow-hidden">
  <Gravity
    attractorPoint={{ x: "50%", y: "50%" }}
    attractorStrength={0.0006}
    cursorStrength={-0.005}
    cursorFieldRadius={200}
  >
    <MatterBody x="50%" y="50%">
      <div class="rounded-full bg-blue-600 px-5 py-3 text-white">
        Hello world!
      </div>
    </MatterBody>
    <MatterBody x="10%" y="10%">
      <div class="rounded-full bg-pink-300 px-5 py-3">Fancy!</div>
    </MatterBody>
  </Gravity>
</div>
```

## Props

### Gravity

| Prop                | Type                                           | Default              | Description                                               |
| ------------------- | ---------------------------------------------- | -------------------- | --------------------------------------------------------- |
| `children`          | `Snippet`                                      | `-`                  | MatterBody components rendered inside the physics world.  |
| `debug`             | `boolean`                                      | `false`              | Shows the Matter.js body and boundary outlines.           |
| `attractorPoint`    | `{ x: number \| string; y: number \| string }` | `{ x: 0.5, y: 0.5 }` | Point toward which all non-static bodies are pulled.      |
| `attractorStrength` | `number`                                       | `0.001`              | Strength of the force applied toward the attractor point. |
| `cursorStrength`    | `number`                                       | `0.0005`             | Cursor force; use a negative value to repel bodies.       |
| `cursorFieldRadius` | `number`                                       | `100`                | Radius in pixels within which the cursor affects bodies.  |
| `resetOnResize`     | `boolean`                                      | `true`               | Rebuilds the physics world after the viewport is resized. |
| `addTopWall`        | `boolean`                                      | `true`               | Adds a collision boundary along the top edge.             |
| `autoStart`         | `boolean`                                      | `true`               | Starts the physics runner when the component mounts.      |
| `class`             | `ClassValue`                                   | `undefined`          | Classes merged onto the physics container.                |

### MatterBody

| Prop                | Type                               | Default       | Description                                                         |
| ------------------- | ---------------------------------- | ------------- | ------------------------------------------------------------------- |
| `children`          | `Snippet`                          | `-`           | Visible HTML or SVG content represented by the physics body.        |
| `matterBodyOptions` | `IBodyDefinition`                  | `-`           | Matter.js friction, restitution, density, and other body options.   |
| `isDraggable`       | `boolean`                          | `true`        | Allows the body to be repositioned with pointer dragging.           |
| `bodyType`          | `"rectangle" \| "circle" \| "svg"` | `"rectangle"` | Collision shape generated for the rendered element.                 |
| `sampleLength`      | `number`                           | `15`          | Sampling distance used when converting SVG paths to vertices.       |
| `x`                 | `number \| string`                 | `0`           | Initial horizontal position as a ratio, percentage, or pixel value. |
| `y`                 | `number \| string`                 | `0`           | Initial vertical position as a ratio, percentage, or pixel value.   |
| `angle`             | `number`                           | `0`           | Initial rotation in degrees.                                        |
| `class`             | `ClassValue`                       | `undefined`   | Classes merged onto the moving body wrapper.                        |

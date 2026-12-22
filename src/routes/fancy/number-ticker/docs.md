# Number Ticker

A component that animates a number from one value to another.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/number-ticker.json
npm install motion-sv runed

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/number-ticker.json
yarn add motion-sv runed

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/number-ticker.json
pnpm add motion-sv runed

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/number-ticker.json
bun add motion-sv runed
```

## Preview

```svelte
<script lang="ts">
  import { NumberTicker } from "#lib/components/fancy/number-ticker/index.js";
</script>

<div class="flex h-[500px] w-full items-center justify-center bg-white p-10">
  <p
    class="flex w-full justify-center text-7xl text-[#1f464d] tabular-nums md:text-9xl"
  >
    <NumberTicker
      from={0}
      target={100}
      autoStart
      transition={{ duration: 3.5, type: "tween", ease: "easeInOut" }}
    />
    %
  </p>
</div>
```

## Examples

### 1. Controlling Animation

Start each ticker when its metric card enters the viewport.

#### controlling-animation.svelte

```svelte
<script lang="ts">
  import {
    Activity,
    ArrowDownRight,
    DollarSign,
    TrendingUp,
    Zap,
  } from "@lucide/svelte";
  import MetricCard from "./metric-card.svelte";

  const cards = [
    {
      title: "Revenue",
      icon: DollarSign,
      from: 0,
      target: 1250321,
      prefix: "$",
      suffix: "",
      gradient: "from-gray-100 to-blue-400",
      large: true,
    },
    {
      title: "Conversion Rate",
      icon: TrendingUp,
      from: 0,
      target: 13,
      prefix: "",
      suffix: "%",
      gradient: "from-gray-100 to-purple-200",
    },
    {
      title: "Bounce Rate",
      icon: ArrowDownRight,
      from: 100,
      target: 36,
      prefix: "",
      suffix: "%",
      gradient: "from-gray-100 to-orange-200",
    },
    {
      title: "Avg. Session Duration",
      icon: Zap,
      from: 0,
      target: 245,
      prefix: "",
      suffix: "s",
      gradient: "from-gray-100 to-purple-200",
    },
    {
      title: "New Users",
      icon: TrendingUp,
      from: 0,
      target: 15420,
      prefix: "",
      suffix: "",
      gradient: "from-gray-100 to-orange-200",
    },
    {
      title: "Active Users",
      icon: Activity,
      from: 0,
      target: 8750,
      prefix: "",
      suffix: "",
      gradient: "from-gray-100 to-blue-200",
    },
  ];
</script>

<div class="h-[620px] w-full bg-white">
  <div class="grid h-full grid-cols-3 grid-rows-2">
    {#each cards as card, index (card.title)}
      <MetricCard {...card} {index} />
    {/each}
  </div>
</div>
```

#### metric-card.svelte

```svelte
<script lang="ts">
  import { NumberTicker } from "#lib/components/fancy/number-ticker/index.js";
  import { motion, useInView } from "motion-sv";
  import type { Component } from "svelte";

  type Props = {
    title: string;
    icon: Component;
    from: number;
    target: number;
    prefix: string;
    suffix: string;
    gradient: string;
    large?: boolean;
    index: number;
  };

  let {
    title,
    icon: Icon,
    from,
    target,
    prefix,
    suffix,
    gradient,
    large = false,
    index,
  }: Props = $props();
  let cardRef = $state<HTMLDivElement | null>(null);
  let tickerRef = $state<{ startAnimation: () => void } | null>(null);
  let inView = useInView(
    () => cardRef,
    () => ({ once: false })
  );

  $effect(() => {
    if (inView.current) tickerRef?.startAnimation();
  });
</script>

<div bind:this={cardRef} class:col-span-2={large} class:row-span-2={large}>
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    class="flex h-full flex-col justify-between bg-linear-to-b from-50% to-130% p-6 text-neutral-950 {gradient}"
  >
    <div class="mb-4 flex items-center justify-between">
      <h3 class="text-xs md:text-sm">{title}</h3>
      <Icon class="h-4 w-4" />
    </div>
    <div
      class:text-2xl={large}
      class:md:text-5xl={large}
      class:text-xl={!large}
      class:md:text-3xl={!large}
    >
      {prefix}<NumberTicker
        bind:this={tickerRef}
        {from}
        {target}
        transition={{
          duration: 3,
          ease: "easeInOut",
          type: "tween",
          delay: index * 0.2,
        }}
        class="tabular-nums"
        autoStart={false}
      />{suffix}
    </div>
  </motion.div>
</div>
```

## Usage

```svelte
<script lang="ts">
  import { NumberTicker } from "#lib/components/fancy/number-ticker/index.js";
</script>

<NumberTicker from={0} target={100} />
```

## Props

| Prop         | Type                               | Default | Description                                      |
| ------------ | ---------------------------------- | ------- | ------------------------------------------------ |
| `from`       | `number`                           | `0`     | Value the ticker starts from.                    |
| `target`     | `number`                           | `100`   | Value the ticker animates toward.                |
| `transition` | `ValueAnimationTransition<number>` | `-`     | Motion transition for the numeric value.         |
| `autoStart`  | `boolean`                          | `true`  | Starts the animation automatically when mounted. |
| `onStart`    | `() => void`                       | `-`     | Called when an animation starts.                 |
| `onComplete` | `() => void`                       | `-`     | Called when an animation completes.              |
| `class`      | `ClassValue`                       | `-`     | Classes merged onto the ticker span.             |

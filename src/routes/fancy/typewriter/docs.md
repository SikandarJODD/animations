# Typewriter

A component that types out a text, one letter at a time.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/typewriter.json
npm install motion-sv runed

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/typewriter.json
yarn add motion-sv runed

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/typewriter.json
pnpm add motion-sv runed

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/typewriter.json
bun add motion-sv runed
```

## Preview

```svelte
<script lang="ts">
  import { Typewriter } from "#lib/components/fancy/typewriter/index.js";
</script>

<div
  class="flex h-[500px] w-full items-start justify-start overflow-hidden bg-white p-8 pt-40 text-xl font-normal text-neutral-950 sm:p-16 sm:pt-48 sm:text-2xl md:text-3xl lg:text-4xl"
>
  <p class="whitespace-pre-wrap">
    <span>We're born 🌞 to </span>
    <Typewriter
      text={[
        "experience",
        "dance",
        "love",
        "be alive",
        "create things that make the world a better place",
      ]}
      speed={70}
      class="text-pretty text-yellow-500"
      waitTime={1500}
      deleteSpeed={40}
      cursorChar="_"
    />
  </p>
</div>
```

## Examples

### 1. Default Example

```svelte
<script lang="ts">
  import { Typewriter } from "#lib/components/fancy/typewriter/index.js";
</script>

<div
  class="flex h-[500px] w-full items-start justify-start overflow-hidden bg-white p-8 pt-40 text-xl font-normal text-neutral-950 sm:p-16 sm:pt-48 sm:text-2xl md:text-3xl lg:text-4xl"
>
  <p class="whitespace-pre-wrap">
    <span>We're born 🌞 to </span>
    <Typewriter
      text={[
        "experience",
        "dance",
        "love",
        "be alive",
        "create things that make the world a better place",
      ]}
      speed={70}
      class="text-pretty text-yellow-500"
      waitTime={1500}
      deleteSpeed={40}
      cursorChar="_"
    />
  </p>
</div>
```

## Usage

```svelte
<script lang="ts">
  import { Typewriter } from "#lib/components/fancy/typewriter/index.js";
</script>

<Typewriter text={["Build", "Create", "Ship"]} />
```

## Props

| Prop                      | Type                       | Default    | Description                                             |
| ------------------------- | -------------------------- | ---------- | ------------------------------------------------------- |
| `text`                    | `string \| string[]`       | `required` | Text or sequence of text strings to type.               |
| `as`                      | `keyof SvelteHTMLElements` | `"div"`    | HTML element used for the wrapper.                      |
| `speed`                   | `number`                   | `50`       | Delay between typed characters in milliseconds.         |
| `initialDelay`            | `number`                   | `0`        | Delay before typing begins in milliseconds.             |
| `waitTime`                | `number`                   | `2000`     | Pause before deleting the current text in milliseconds. |
| `deleteSpeed`             | `number`                   | `30`       | Delay between deleted characters in milliseconds.       |
| `loop`                    | `boolean`                  | `true`     | Repeats the text sequence.                              |
| `class`                   | `ClassValue`               | `-`        | Classes merged onto the typewriter wrapper.             |
| `showCursor`              | `boolean`                  | `true`     | Shows the animated cursor.                              |
| `hideCursorOnType`        | `boolean`                  | `false`    | Hides the cursor while text is being typed or deleted.  |
| `cursorChar`              | `string \| Snippet`        | `"\|"`     | Character or snippet rendered as the cursor.            |
| `cursorAnimationVariants` | `Variants`                 | `-`        | Motion variants used to animate the cursor.             |
| `cursorClassName`         | `ClassValue`               | `"ml-1"`   | Classes applied directly to the cursor element.         |

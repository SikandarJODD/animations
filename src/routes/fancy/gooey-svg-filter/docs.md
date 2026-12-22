# Gooey Svg Filter

An SVG filter that blends nearby elements into a fluid, gooey surface.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/gooey-svg-filter.json

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/gooey-svg-filter.json

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/gooey-svg-filter.json

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/gooey-svg-filter.json
```

## Preview

```svelte
<script lang="ts">
  import { GooeySvgFilter } from "#lib/components/fancy/gooey-svg-filter/index.js";
  import { AnimatePresence, motion } from "motion-sv";

  const tabs = [
    {
      title: "2024",
      files: [
        "learning-to-meditate.md",
        "spring-garden-plans.md",
        "travel-wishlist.md",
        "new-coding-projects.md",
      ],
    },
    {
      title: "2023",
      files: [
        "year-in-review.md",
        "marathon-training-log.md",
        "recipe-collection.md",
        "book-reflections.md",
      ],
    },
    {
      title: "2022",
      files: [
        "moving-to-a-new-city.md",
        "starting-a-blog.md",
        "photography-basics.md",
        "first-coding-project.md",
      ],
    },
    {
      title: "2021",
      files: [
        "goals-and-aspirations.md",
        "daily-gratitude.md",
        "learning-to-cook.md",
        "remote-work-journal.md",
      ],
    },
  ];

  let activeTab = $state(0);
  let isGooeyEnabled = $state(true);
</script>

<div
  class="relative flex h-[620px] w-full justify-center bg-white p-8 text-xs sm:text-sm md:text-base"
>
  <GooeySvgFilter id="gooey-filter-tabs" strength={12} />

  <button
    type="button"
    onclick={() => (isGooeyEnabled = !isGooeyEnabled)}
    class="absolute top-4 left-4 z-10 rounded-md border border-neutral-200 bg-white px-3 py-2 text-neutral-900"
  >
    {isGooeyEnabled ? "Disable filter" : "Enable filter"}
  </button>

  <div class="relative mt-24 w-11/12 md:w-4/5">
    <div
      class="absolute inset-0"
      style:filter={isGooeyEnabled ? "url(#gooey-filter-tabs)" : "none"}
    >
      <div class="flex w-full">
        {#each tabs as _, index}
          <div class="relative h-8 flex-1 md:h-12">
            {#if activeTab === index}
              <motion.div
                layoutId="active-tab"
                class="absolute inset-0 bg-[#efefef]"
                transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              />
            {/if}
          </div>
        {/each}
      </div>

      <div
        class="h-[250px] w-full overflow-hidden bg-[#efefef] text-neutral-500 md:h-[300px]"
      >
        <AnimatePresence mode="popLayout">
          {#key activeTab}
            <motion.div
              initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -50, filter: "blur(10px)" }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              class="p-8 md:p-12"
            >
              <ul class="mt-4 sm:mt-8">
                {#each tabs[activeTab].files as file}
                  <li
                    class="border-b border-neutral-500/50 pt-2 pb-1 text-black"
                  >
                    {file}
                  </li>
                {/each}
              </ul>
            </motion.div>
          {/key}
        </AnimatePresence>
      </div>
    </div>

    <div class="relative flex w-full">
      {#each tabs as tab, index}
        <button
          type="button"
          onclick={() => (activeTab = index)}
          class="h-8 flex-1 md:h-12"
        >
          <span
            class="flex h-full w-full items-center justify-center"
            class:text-black={activeTab === index}
            class:text-neutral-500={activeTab !== index}>{tab.title}</span
          >
        </button>
      {/each}
    </div>
  </div>
</div>
```

## Examples

### 1. Fluid Interface

```svelte
<script lang="ts">
  import { GooeySvgFilter } from "#lib/components/fancy/gooey-svg-filter/index.js";
  import { Home, Mail, Menu, Settings, User, X } from "@lucide/svelte";
  import { AnimatePresence, motion } from "motion-sv";

  const menuItems = [
    { icon: Home, label: "Home" },
    { icon: Mail, label: "Contact" },
    { icon: User, label: "Profile" },
    { icon: Settings, label: "Settings" },
  ];

  let isOpen = $state(false);
</script>

<div
  class="relative flex h-[500px] w-full items-center justify-center bg-white text-neutral-950"
>
  <GooeySvgFilter id="gooey-filter-menu" strength={5} />

  <div class="absolute top-4 left-4" style:filter="url(#gooey-filter-menu)">
    <AnimatePresence>
      {#if isOpen}
        {#each menuItems as item, index (item.label)}
          <motion.button
            type="button"
            aria-label={item.label}
            class="absolute flex h-12 w-12 items-center justify-center rounded-full bg-[#efefef]"
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: (index + 1) * 44, opacity: 1 }}
            exit={{ y: 0, opacity: 0 }}
            transition={{
              delay: index * 0.05,
              duration: 0.4,
              type: "spring",
              bounce: 0,
            }}
          >
            <item.icon class="h-5 w-5 text-neutral-600 hover:text-black" />
          </motion.button>
        {/each}
      {/if}
    </AnimatePresence>

    <motion.button
      type="button"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      class="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#efefef]"
      onclick={() => (isOpen = !isOpen)}
    >
      <AnimatePresence mode="wait">
        {#key isOpen}
          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(10px)" }}
            transition={{ duration: 0.2 }}
          >
            {#if isOpen}<X class="h-5 w-5" />{:else}<Menu
                class="h-5 w-5"
              />{/if}
          </motion.div>
        {/key}
      </AnimatePresence>
    </motion.button>
  </div>

  <p>Open the menu in the top-left corner</p>
</div>
```

## Usage

```svelte
<script lang="ts">
  import { GooeySvgFilter } from "#lib/components/fancy/gooey-svg-filter/index.js";
</script>

<GooeySvgFilter id="gooey" strength={10} />

<div style:filter="url(#gooey)" class="flex gap-0">
  <div class="h-16 w-16 rounded-full bg-blue-500"></div>
  <div class="h-16 w-16 rounded-full bg-blue-500"></div>
</div>
```

## Props

| Prop       | Type     | Default          | Description                                         |
| ---------- | -------- | ---------------- | --------------------------------------------------- |
| `id`       | `string` | `"gooey-filter"` | Unique SVG filter ID used by CSS filter references. |
| `strength` | `number` | `10`             | Blur strength used to merge nearby shapes.          |

# Marquee Along SVG Path

A component that scrolls html elements along an SVG path.

## Installation

```bash
# npm
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/marquee-along-svg-path.json
npm install motion-sv runed svg-path-commander

# yarn
npx shadcn-svelte@latest add https://sv-animations.vercel.app/f/marquee-along-svg-path.json
yarn add motion-sv runed svg-path-commander

# pnpm
pnpm dlx shadcn-svelte@latest add https://sv-animations.vercel.app/f/marquee-along-svg-path.json
pnpm add motion-sv runed svg-path-commander

# bun
bun x shadcn-svelte@latest add https://sv-animations.vercel.app/f/marquee-along-svg-path.json
bun add motion-sv runed svg-path-commander
```

## Preview

```svelte
<script lang="ts">
	import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

	const path =
		"M1 209.434C58.5872 255.935 387.926 325.938 482.583 209.434C600.905 63.8051 525.516 -43.2211 427.332 19.9613C329.149 83.1436 352.902 242.723 515.041 267.302C644.752 286.966 943.56 181.94 995 156.5";

	const imageIds = [
		"b9909337-7a53-48bc-9672-33fbd0f040a1",
		"ecdc9dd7-2862-4c28-abb1-dcc0947390f3",
		"79de41ec-baa4-4ac0-a9a4-c090005ca640",
		"1a18b312-21cd-4484-bce5-9fb7ed1c5e01",
		"d765f64f-7a66-462f-8b2d-3d7bc8d7db55",
		"6b9f08ea-f0c5-471f-a620-71221ff1fb65",
		"40a09525-4b00-4666-86f0-3c45f5d77605",
		"14f05ab6-b4d0-4605-9007-8a2190a249d0",
		"d05009a2-a2f8-4a4c-a0de-e1b0379dddb8",
		"ba646e35-efc2-494a-961b-b40f597e6fc9",
		"e899f9c3-ed48-4899-8c16-fbd5a60705da",
		"24e83c11-c607-45cd-88fb-5059960b56a0",
		"cd346bce-f415-4ea7-8060-99c5f7c1741a",
	];
</script>

<div class="h-64 w-full overflow-hidden bg-zinc-50 sm:h-80 dark:bg-zinc-950">
	<MarqueeAlongSvgPath
		items={imageIds}
		{path}
		viewBox="0 0 996 330"
		baseVelocity={8}
		slowdownOnHover
		draggable
		repeat={2}
		dragSensitivity={0.1}
		class="size-full scale-105"
		responsive
		grabCursor
	>
		{#snippet children(id, index)}
			<img
				src={`https://cdn.cosmos.so/${id}?format=jpeg`}
				alt={`Artwork ${index + 1}`}
				class="w-14 object-cover transition-transform duration-300 hover:scale-150"
				decoding="async"
				draggable={false}
			/>
		{/snippet}
	</MarqueeAlongSvgPath>
</div>
```

## Examples

### 1. Closed loop

```svelte
<script lang="ts">
	import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

	const path = "M40 70 A120 42 0 1 1 280 70 A120 42 0 1 1 40 70 Z";
	const labels = ["Design", "Code", "Motion"];
</script>

<MarqueeAlongSvgPath
	items={labels}
	{path}
	viewBox="0 0 320 140"
	height={160}
	repeat={1}
	showPath
	class="w-full"
>
	{#snippet children(label)}
		<span class="bg-foreground text-background rounded-full px-3 py-1 text-xs">{label}</span>
	{/snippet}
</MarqueeAlongSvgPath>
```

### 2. Scroll speed

Scroll the page to change the speed and direction.

```svelte
<script lang="ts">
	import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

	const path = "M24 98 C100 20 220 160 336 74";
	const colors = ["bg-indigo-500", "bg-fuchsia-500", "bg-amber-500"];
</script>

<MarqueeAlongSvgPath
	items={colors}
	{path}
	viewBox="0 0 360 160"
	height={160}
	repeat={2}
	showPath
	useScrollVelocity
	scrollAwareDirection
	class="w-full"
>
	{#snippet children(color)}
		<span class={["block size-5 rounded-full", color]} aria-hidden="true"></span>
	{/snippet}
</MarqueeAlongSvgPath>
```

## Usage

```svelte
<script lang="ts">
	import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

	const items = ["Svelte", "Motion", "SVG"];
	const path = "M20 70 Q160 10 300 70";
</script>

<MarqueeAlongSvgPath {items} {path} viewBox="0 0 320 100" height={120} repeat={1}>
	{#snippet children(item)}
		<span>{item}</span>
	{/snippet}
</MarqueeAlongSvgPath>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly T[]` | `required` | Items spaced evenly along the path. |
| `children` | `Snippet<[T, number]>` | `required` | Renders each item with its original index. |
| `path` | `string` | `required` | SVG path data, in the same format as a path's d attribute. |
| `getItemKey` | `(item: T, index: number) => string \| number` | `Item index` | Provides a stable key for each item. |
| `class` | `ClassValue` | `-` | Classes for the outer wrapper. |
| `pathId` | `string` | `Auto-generated` | ID of the SVG path element. |
| `viewBox` | `string` | `"0 0 100 100"` | Coordinate space used by the path. |
| `preserveAspectRatio` | `PreserveAspectRatio` | `"xMidYMid meet"` | Controls how the SVG viewBox fits and aligns in its viewport. |
| `width` | `string \| number` | `"100%"` | Width of the SVG viewport. |
| `height` | `string \| number` | `"100%"` | Height of the SVG viewport. |
| `showPath` | `boolean` | `false` | Draws the path with the current text color. |
| `responsive` | `boolean` | `false` | Scales items with the SVG. By default, items keep their original size. |
| `repeat` | `number` | `3` | Number of copies of the item list, including the original. |
| `baseVelocity` | `number` | `5` | Percentage points of the path traveled per second. |
| `direction` | `"normal" \| "reverse"` | `"normal"` | Starting direction of the marquee. |
| `easing` | `(progress: number) => number` | `-` | Remaps each item's normalized progress along the path. |
| `slowdownOnHover` | `boolean` | `false` | Slows the marquee when the pointer hovers over an item. |
| `slowDownFactor` | `number` | `0.3` | Speed multiplier while an item is hovered. |
| `slowDownSpringConfig` | `SpringOptions` | `{ damping: 50, stiffness: 400 }` | Spring settings for changes in hover speed. |
| `useScrollVelocity` | `boolean` | `false` | Speeds up the marquee as the scroll velocity increases. |
| `scrollAwareDirection` | `boolean` | `false` | Changes the marquee direction to match the scroll direction. |
| `scrollSpringConfig` | `SpringOptions` | `{ damping: 50, stiffness: 400 }` | Spring settings for smoothing scroll velocity. |
| `scrollContainer` | `HTMLElement \| null` | `Page` | Element to observe when a scroll option is enabled. |
| `draggable` | `boolean` | `false` | Lets users move the marquee by dragging horizontally. |
| `dragSensitivity` | `number` | `0.2` | Path progress in percentage points per pixel dragged. |
| `dragVelocityDecay` | `number` | `0.96` | Fraction of drag velocity kept per 60 Hz frame after release. |
| `dragAwareDirection` | `boolean` | `false` | Continues in the last drag direction after release. |
| `grabCursor` | `boolean` | `false` | Shows grab and grabbing cursors when dragging is enabled. |
| `enableRollingZIndex` | `boolean` | `true` | Updates each item's stacking order as it moves along the path. |
| `zIndexBase` | `number` | `1` | Starting z-index for items at the beginning of the path. |
| `zIndexRange` | `number` | `10` | Amount added to the base z-index over one path traversal. |
| `cssVariableInterpolation` | `readonly PathCssVariable[]` | `[]` | Each entry interpolates a CSS custom property from its start to end value. |

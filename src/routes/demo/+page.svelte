<script lang="ts">
	import type { Component } from "svelte";
	import { PressedKeys } from "runed";
	import BoxCarousel from "../fancy/box-carousel/examples/preview.svelte";
	import BreathingText from "../fancy/breathing-text/examples/preview.svelte";
	import CirclingElements from "../fancy/circling-elements/examples/preview.svelte";
	import CursorAttractorAndGravity from "../fancy/cursor-attractor-and-gravity/examples/preview.svelte";
	import DragElements from "../fancy/drag-elements/examples/preview.svelte";
	import Float from "../fancy/float/examples/preview.svelte";
	import GooeySvgFilter from "../fancy/gooey-svg-filter/examples/preview.svelte";
	import ImageTrail from "../fancy/image-trail/examples/preview.svelte";
	import LetterSwapPingPong from "../fancy/letter-swap-ping-pong/examples/preview.svelte";
	import NumberTicker from "../fancy/number-ticker/examples/preview.svelte";
	import RandomLetterSwapPingPong from "../fancy/random-letter-swap-ping-pong/examples/preview.svelte";
	import ScrollAndSwap from "../fancy/scroll-and-swap/examples/preview.svelte";
	import StackingCards from "../fancy/stacking-cards/examples/preview.svelte";
	import Typewriter from "../fancy/typewriter/examples/preview.svelte";
	import UnderlineAnimation from "../fancy/underline-animation/examples/preview.svelte";
	import VariableFontAndCursor from "../fancy/variable-font-and-cursor/examples/preview.svelte";
	import VariableFontCursorProximity from "../fancy/variable-font-cursor-proximity/examples/preview.svelte";
	import VariableFontHoverByLetter from "../fancy/variable-font-hover-by-letter/examples/preview.svelte";
	import VariableFontHoverByRandomLetter from "../fancy/variable-font-hover-by-random-letter/examples/preview.svelte";

	type Demo = {
		name: string;
		component: Component;
	};

	const demos: Demo[] = [
		{ name: "box-carousel", component: BoxCarousel },
		{ name: "breathing-text", component: BreathingText },
		{ name: "circling-elements", component: CirclingElements },
		{ name: "cursor-attractor-and-gravity", component: CursorAttractorAndGravity },
		{ name: "drag-elements", component: DragElements },
		{ name: "float", component: Float },
		{ name: "gooey-svg-filter", component: GooeySvgFilter },
		{ name: "image-trail", component: ImageTrail },
		{ name: "letter-swap-ping-pong", component: LetterSwapPingPong },
		{ name: "number-ticker", component: NumberTicker },
		{ name: "random-letter-swap-ping-pong", component: RandomLetterSwapPingPong },
		{ name: "scroll-and-swap", component: ScrollAndSwap },
		{ name: "stacking-cards", component: StackingCards },
		{ name: "typewriter", component: Typewriter },
		{ name: "underline-animation", component: UnderlineAnimation },
		{ name: "variable-font-and-cursor", component: VariableFontAndCursor },
		{ name: "variable-font-cursor-proximity", component: VariableFontCursorProximity },
		{ name: "variable-font-hover-by-letter", component: VariableFontHoverByLetter },
		{
			name: "variable-font-hover-by-random-letter",
			component: VariableFontHoverByRandomLetter,
		},
	];

	let currentIndex = $state(0);
	let currentDemo = $derived(demos[currentIndex]);
	let CurrentPreview = $derived(currentDemo.component);

	function showNext() {
		currentIndex = (currentIndex + 1) % demos.length;
	}

	function showPrevious() {
		currentIndex = (currentIndex - 1 + demos.length) % demos.length;
	}

	const pressedKeys = new PressedKeys();
	pressedKeys.onKeys("arrowright", showNext);
	pressedKeys.onKeys("arrowleft", showPrevious);
</script>

<svelte:head>
	<title>{currentDemo.name} — Fancy component preview</title>
	<meta name="robots" content="noindex,nofollow" />
</svelte:head>

<section class="showcase" aria-label="Fancy component previews">
	<div class="showcase-frame">
		<h1>{currentDemo.name}</h1>

		<div class="preview-stage">
			{#key currentDemo.name}
				<CurrentPreview />
			{/key}
		</div>

		{#each ["top-left", "top-right", "bottom-left", "bottom-right"] as position}
			<span class="crop-point {position}" aria-hidden="true"></span>
		{/each}

		<!-- <button
			class="previous"
			type="button"
			onclick={showPrevious}
			aria-label="Previous component"
		>
			<span aria-hidden="true">←</span>
		</button>
		<button class="next" type="button" onclick={showNext} aria-label="Next component">
			<span aria-hidden="true">→</span>
		</button> -->
	</div>
</section>

<style>
	.showcase {
		display: grid;
		min-height: 100svh;
		place-items: center;
		padding: 24px;
		background: #0b0b0c;
	}

	.showcase-frame {
		position: relative;
		width: min(calc(100vw - 48px), calc((100svh - 48px) * 16 / 9));
		aspect-ratio: 16 / 9;
		overflow: hidden;
		border: 1px solid rgb(255 255 255 / 0.14);
		border-radius: 28px;
		corner-shape: superellipse(2);
		background: white;
		box-shadow: 0 24px 80px rgb(0 0 0 / 0.32);
	}

	h1 {
		position: absolute;
		top: 22px;
		left: 50%;
		z-index: 20;
		margin: 0;
		transform: translateX(-50%);
		color: rgb(17 17 17 / 0.72);
		font-family: var(--font-allo);
		font-size: 16px;
		font-weight: 500;
		letter-spacing: -0.01em;
		white-space: nowrap;
	}

	.preview-stage {
		display: flex;
		height: 100%;
		width: 100%;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}

	.preview-stage :global(> *) {
		width: 100%;
		max-width: 100%;
		max-height: 100%;
	}

	button {
		position: absolute;
		top: 50%;
		z-index: 30;
		display: grid;
		height: 42px;
		width: 42px;
		translate: 0 -50%;
		place-items: center;
		border: 1px solid rgb(17 17 17 / 0.1);
		border-radius: 999px;
		background: rgb(255 255 255 / 0.72);
		color: rgb(17 17 17 / 0.68);
		font-size: 18px;
		line-height: 1;
		backdrop-filter: blur(8px);
		cursor: pointer;
		transition:
			background-color 140ms ease,
			color 140ms ease,
			transform 140ms cubic-bezier(0.23, 1, 0.32, 1);
	}

	button:hover {
		background: rgb(255 255 255 / 0.92);
		color: #111;
	}

	button:active {
		transform: scale(0.96);
	}

	button:focus-visible {
		outline: 2px solid #111;
		outline-offset: 2px;
	}

	.previous {
		left: 20px;
	}

	.next {
		right: 20px;
	}

	.crop-point {
		position: absolute;
		z-index: 40;
		height: 4px;
		width: 4px;
		border-radius: 50%;
		background: rgb(82 82 82 / 0.48);
		box-shadow: 0 0 0 1px rgb(255 255 255 / 0.2);
		pointer-events: none;
	}

	.top-left {
		top: 12px;
		left: 12px;
	}

	.top-right {
		top: 12px;
		right: 12px;
	}

	.bottom-left {
		bottom: 12px;
		left: 12px;
	}

	.bottom-right {
		right: 12px;
		bottom: 12px;
	}

	@media (max-width: 640px) {
		.showcase {
			padding: 12px;
		}

		.showcase-frame {
			width: calc(100vw - 24px);
			border-radius: 20px;
		}

		h1 {
			top: 14px;
			font-size: 12px;
		}

		button {
			height: 34px;
			width: 34px;
		}

		.previous {
			left: 12px;
		}

		.next {
			right: 12px;
		}
	}
</style>

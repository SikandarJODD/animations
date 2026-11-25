<script lang="ts">
	import { motion, type Variants } from "motion-sv";
	import { watch } from "runed";
	import type { Snippet } from "svelte";
	import type { ClassValue, HTMLAttributes, SvelteHTMLElements } from "svelte/elements";

	import { cn } from "#lib/utils.js";

	type ElementType = keyof SvelteHTMLElements;
	type CursorContent = string | Snippet;

	interface TypewriterProps extends HTMLAttributes<HTMLElement> {
		/** Text or array of texts to type out. */
		text: string | string[];
		/** HTML tag to render the component as. */
		as?: ElementType;
		/** Speed of typing in milliseconds. */
		speed?: number;
		/** Initial delay before typing starts in milliseconds. */
		initialDelay?: number;
		/** Time to wait between typing and deleting in milliseconds. */
		waitTime?: number;
		/** Speed of deleting characters in milliseconds. */
		deleteSpeed?: number;
		/** Whether to loop through the text array. */
		loop?: boolean;
		class?: ClassValue;
		/** Whether to show the cursor. */
		showCursor?: boolean;
		/** Whether to hide the cursor while typing or deleting. */
		hideCursorOnType?: boolean;
		/** Character or snippet to render as the cursor. */
		cursorChar?: CursorContent;
		/** Motion variants used to animate the cursor. */
		cursorAnimationVariants?: Variants;
		cursorClassName?: ClassValue;
	}

	const defaultCursorAnimationVariants = {
		initial: { opacity: 0 },
		animate: {
			opacity: 1,
			transition: {
				duration: 0.01,
				repeat: Infinity,
				repeatDelay: 0.4,
				repeatType: "reverse",
			},
		},
	} satisfies Variants;

	let {
		text,
		as = "div",
		speed = 50,
		initialDelay = 0,
		waitTime = 2000,
		deleteSpeed = 30,
		loop = true,
		class: className,
		showCursor = true,
		hideCursorOnType = false,
		cursorChar = "|",
		cursorAnimationVariants = defaultCursorAnimationVariants,
		cursorClassName = "ml-1",
		...props
	}: TypewriterProps = $props();

	let displayText = $state("");
	let currentIndex = $state(0);
	let isDeleting = $state(false);
	let currentTextIndex = $state(0);

	let texts = $derived(Array.isArray(text) ? text : [text]);
	let currentText = $derived(texts[currentTextIndex] ?? "");
	let cursorHidden = $derived(
		hideCursorOnType && (currentIndex < currentText.length || isDeleting)
	);

	watch(
		[
			() => currentIndex,
			() => displayText,
			() => isDeleting,
			() => speed,
			() => deleteSpeed,
			() => waitTime,
			() => texts,
			() => currentTextIndex,
			() => loop,
			() => initialDelay,
		],
		() => {
			let timeout: ReturnType<typeof setTimeout> | undefined;
			const activeText = texts[currentTextIndex] ?? "";

			const startTyping = () => {
				if (isDeleting) {
					if (displayText === "") {
						isDeleting = false;

						if (currentTextIndex === texts.length - 1 && !loop) {
							return;
						}

						currentTextIndex = (currentTextIndex + 1) % texts.length;
						currentIndex = 0;
						timeout = setTimeout(() => {}, waitTime);
					} else {
						timeout = setTimeout(() => {
							displayText = displayText.slice(0, -1);
						}, deleteSpeed);
					}

					return;
				}

				if (currentIndex < activeText.length) {
					timeout = setTimeout(() => {
						displayText += activeText[currentIndex];
						currentIndex += 1;
					}, speed);
				} else if (texts.length > 1) {
					timeout = setTimeout(() => {
						isDeleting = true;
					}, waitTime);
				}
			};

			if (currentIndex === 0 && !isDeleting && displayText === "") {
				timeout = setTimeout(startTyping, initialDelay);
			} else {
				startTyping();
			}

			return () => {
				if (timeout !== undefined) {
					clearTimeout(timeout);
				}
			};
		}
	);
</script>

<svelte:element
	this={as}
	class={cn("inline whitespace-pre-wrap tracking-tight", className)}
	{...props}
>
	<span>{displayText}</span>
	{#if showCursor}
		<motion.span
			variants={cursorAnimationVariants}
			class={cn(cursorClassName, cursorHidden && "hidden")}
			initial="initial"
			animate="animate"
		>
			{#if typeof cursorChar === "string"}
				{cursorChar}
			{:else}
				{@render cursorChar()}
			{/if}
		</motion.span>
	{/if}
</svelte:element>

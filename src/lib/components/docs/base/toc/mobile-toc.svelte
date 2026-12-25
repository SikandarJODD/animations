<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import { Collapsible } from "bits-ui";
	import { watch } from "runed";
	import { cubicOut } from "svelte/easing";
	import { prefersReducedMotion, Tween } from "svelte/motion";
	import { innerHeight, scrollY } from "svelte/reactivity/window";
	import type { Heading } from "#lib/hooks/use-toc.svelte.js";

	let { toc, article }: { toc: Heading[]; article: HTMLElement | undefined } = $props();
	let open = $state(false);
	let bar = $state<HTMLDivElement | null>(null);
	let activeIndex = $state<number>();
	const headings = $derived(flattenHeadings(toc));
	const activeLabel = $derived(headings.find((heading) => heading.index === activeIndex)?.label);
	const progress = new Tween(0, { duration: 120, easing: cubicOut });

	watch(
		[
			() => article,
			() => bar,
			() => headings,
			() => scrollY.current,
			() => innerHeight.current,
			() => prefersReducedMotion.current,
		],
		() => updateReadingPosition()
	);

	watch(
		() => article,
		(element) => {
			if (!element) return;

			const observer = new ResizeObserver(updateReadingPosition);
			observer.observe(element);
			return () => observer.disconnect();
		}
	);

	function updateReadingPosition() {
		const viewportHeight = innerHeight.current;
		const bounds = article?.getBoundingClientRect();
		const barBounds = bar?.getBoundingClientRect();
		if (!bounds || !barBounds?.height || viewportHeight === undefined) return;

		const travel = bounds.height - (viewportHeight - barBounds.bottom);
		const value =
			travel > 0 ? Math.min(1, Math.max(0, (barBounds.bottom - bounds.top) / travel)) : 0;

		// Include the gap between the sticky bar and an anchored heading.
		const readingLine = barBounds.bottom + 8;
		let activeHeading = headings[0];
		for (const heading of headings) {
			if (value < 1 && heading.ref.getBoundingClientRect().top > readingLine) break;
			activeHeading = heading;
		}
		activeIndex = activeHeading?.index;

		if (prefersReducedMotion.current) {
			void progress.set(value, { duration: 0 });
		} else if (value !== progress.target) {
			void progress.set(value);
		}
	}

	function flattenHeadings(headings: Heading[]): Heading[] {
		return headings.flatMap((heading) => [heading, ...flattenHeadings(heading.children)]);
	}

	function closeOnNavigate(event: MouseEvent) {
		if (
			event.defaultPrevented ||
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey
		)
			return;

		open = false;
	}
</script>

{#snippet headingLinks(headings: Heading[], nested = false)}
	<ul class={["m-0 list-none p-0", { "pl-5": nested }]}>
		{#each headings as heading (heading.index)}
			<li>
				{#if heading.id}
					<a
						href={`#${encodeURIComponent(heading.id)}`}
						aria-current={heading.index === activeIndex ? "location" : undefined}
						class="text-muted-foreground hover:text-foreground focus-visible:outline-ring aria-[current=location]:from-primary/10 aria-[current=location]:text-foreground flex min-h-8 items-center rounded-md px-2 py-1 aria-[current=location]:bg-linear-to-r aria-[current=location]:to-transparent"
						onclick={closeOnNavigate}
					>
						{heading.label}
					</a>
				{:else}
					<span class="text-muted-foreground flex min-h-8 items-center px-2 py-1"
						>{heading.label}</span
					>
				{/if}
				{#if heading.children.length}
					{@render headingLinks(heading.children, true)}
				{/if}
			</li>
		{/each}
	</ul>
{/snippet}

{#if toc.length}
	<Collapsible.Root
		bind:open
		bind:ref={bar}
		data-mobile-toc
		class="bg-background sticky top-[calc(3.5rem)] z-30 mb-2 min-[1250px]:hidden"
	>
		<Collapsible.Trigger
			aria-label={activeLabel ? `On this page: ${activeLabel}` : "On this page"}
			class="text-foreground hover:bg-accent/60 focus-visible:ring-ring flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-sm font-medium outline-none focus-visible:ring-2"
		>
			<svg
				aria-hidden="true"
				viewBox="0 0 20 20"
				class="size-[18px] shrink-0 -rotate-90 fill-none"
				stroke-width="2"
			>
				<circle cx="10" cy="10" r="8" class="stroke-muted-foreground/25" />
				<circle
					cx="10"
					cy="10"
					r="8"
					pathLength="1"
					stroke-linecap="round"
					stroke-dasharray="1"
					stroke-dashoffset={1 - progress.current}
					opacity={progress.current > 0 ? 1 : 0}
					class="stroke-foreground/70 dark:stroke-foreground/80"
				/>
			</svg>
			<span class="min-w-0 flex-1 truncate">{activeLabel ?? "On this page"}</span>
			<ChevronDownIcon
				aria-hidden="true"
				class={[
					"text-muted-foreground size-4 shrink-0 motion-safe:transition-transform",
					{ "rotate-180": open },
				]}
			/>
		</Collapsible.Trigger>
		<Collapsible.Content forceMount>
			{#snippet child({ props, open: expanded })}
				<div
					{...props}
					class="panel absolute inset-x-0 top-full overflow-clip"
					inert={!expanded}
				>
					<nav
						aria-label="On this page"
						class="bg-background max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain rounded-b-md px-1 pt-1 pb-2! text-[13px]/[18px]"
					>
						{@render headingLinks(toc)}
					</nav>
				</div>
			{/snippet}
		</Collapsible.Content>
	</Collapsible.Root>
{/if}

<style>
	@media (width < 1250px) {
		:global([data-mobile-toc] + main [data-toc-index][id]) {
			scroll-margin-top: 6.5rem;
		}
	}

	.panel {
		visibility: hidden;
	}

	.panel[data-state="open"] {
		visibility: visible;
	}

	@media (prefers-reduced-motion: no-preference) {
		.panel {
			transition: visibility 0s 150ms;
		}

		.panel[data-state="open"] {
			transition-delay: 0s;
		}

		.panel nav {
			transform: translateY(-100%);
			transition: transform 150ms cubic-bezier(0.25, 1, 0.5, 1);
		}

		.panel[data-state="open"] nav {
			transform: translateY(0);
			transition: transform 250ms cubic-bezier(0.32, 0.72, 0, 1);
			transition-timing-function: linear(0, 0.65 24%, 0.94 47%, 1.008 70%, 0.998 86%, 1);
		}
	}
</style>

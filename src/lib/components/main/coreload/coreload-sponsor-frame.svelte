<script lang="ts" module>
	import { tv, type VariantProps } from "tailwind-variants";

	const coreloadFrameVariants = tv({
		slots: {
			card: "group text-foreground focus-visible:outline-foreground/65 block w-full rounded-2xl font-mono outline-none focus-visible:outline-2 focus-visible:outline-offset-2",
			frame: "border transition-colors",
			panel: "p-3",
			accent: "",
		},
		variants: {
			variant: {
				strong: {
					frame: "border-[#f2c4af] bg-[#fce5da] group-hover:border-[#ba5f3c] dark:border-[#53362b] dark:bg-[#30201a] dark:group-hover:border-[#b4755c]",
					panel: "border-[#f2c4af] bg-[#fff3eb] dark:border-[#53362b] dark:bg-[#211714]",
					accent: "text-[#a63713] dark:text-[#ff9268]",
				},
				soft: {
					frame: "border-[#eadbd2] bg-[#faf0ea] group-hover:border-[#c68b73] dark:border-[#3b2e29] dark:bg-[#241d1a] dark:group-hover:border-[#975e49]",
					panel: "border-[#eadbd2] bg-[#fffbf9] dark:border-[#3b2e29] dark:bg-[#191615]",
					accent: "text-[#a34122] dark:text-[#ff7f4d]",
				},
				monochrome: {
					frame: "border-border bg-muted/80 group-hover:border-foreground/30",
					panel: "border-border bg-card",
					accent: "text-foreground",
				},
			},
		},
		defaultVariants: { variant: "soft" },
	});

	export type CoreloadFrameVariant = NonNullable<
		VariantProps<typeof coreloadFrameVariants>["variant"]
	>;
</script>

<script lang="ts">
	import * as Frame from "#lib/components/ui/frame/index.js";
	import { cn } from "#lib/utils.js";
	import shield from "./coreload-shield.svg";

	let { variant, class: className }: { variant?: CoreloadFrameVariant; class?: string } =
		$props();
	let styles = $derived(coreloadFrameVariants({ variant }));
</script>

<a
	href="https://coreload.com/bhide"
	rel="sponsored"
	data-s-event="sponsored:coreload"
	class={cn(styles.card(), className)}
>
	<Frame.Root class={styles.frame()}>
		<Frame.Panel class={styles.panel()}>
			<span class="text-muted-foreground flex items-center gap-2 text-xs">
				<svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true" class="shrink-0">
					<rect x="2" y="8" width="7" height="3.5" rx="1.75" fill="currentColor" />
					<rect x="0" y="14.25" width="9" height="3.5" rx="1.75" fill="currentColor" />
					<rect x="4" y="20.5" width="5" height="3.5" rx="1.75" fill="currentColor" />
					<rect x="12" y="6" width="20" height="20" rx="5" fill="#ff5b1f" />
				</svg>
				<span
					>Sponsored by <strong class="text-primary/80 font-semibold dark:text-white"
						>coreload</strong
					></span
				>
			</span>
			<span class="mt-2 block text-sm leading-snug font-medium">
				<span class={styles.accent()}>2× faster CI.</span> Up to 14× cheaper than
				<span class="block">GitHub.</span>
			</span>
			<span class="absolute right-1 bottom-1">
				<span
					class="security-label flex h-5 items-center gap-1 rounded-full bg-[#dff5e9] pl-2 text-[11px] leading-none text-[#17563f] dark:bg-[#1b2c23] dark:text-[#b6e7ca]"
				>
					<span>SOC 2 Type 1</span>
					<span
						class="grid size-5 shrink-0 place-items-center rounded-full border border-[#80c7a4] bg-[#c7eed9] text-[#08704d] dark:border-[#365444] dark:bg-[#202f27] dark:text-[#a9d9bc]"
						aria-hidden="true"
					>
						<span
							style:mask-image={`url("${shield}")`}
							class="size-3 bg-current mask-contain mask-no-repeat"
						></span>
					</span>
				</span>
			</span>
		</Frame.Panel>
		<Frame.Footer class="px-3 py-2">
			<span class="block text-xs leading-snug font-semibold">#1 on RunnersBench</span>
			<span class="text-muted-foreground mt-1 block text-xs leading-snug">
				<span class={cn("font-medium", styles.accent())}>Linux x64</span> · fastest &amp; lowest
				pay-as-you-go cost
			</span>
		</Frame.Footer>
	</Frame.Root>
</a>

<style>
	.security-label {
		clip-path: inset(0 round 999px);
	}

	@media (hover: hover) and (pointer: fine) {
		a:not(:hover, :focus-visible) .security-label {
			clip-path: inset(0 0 0 calc(100% - 1.25rem) round 999px);
		}
	}

	@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
		.security-label {
			transition: clip-path 125ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
		}

		a:hover .security-label {
			transition: clip-path 170ms cubic-bezier(0.23, 1, 0.32, 1);
		}

		a:focus-visible .security-label {
			transition: none;
		}
	}
</style>

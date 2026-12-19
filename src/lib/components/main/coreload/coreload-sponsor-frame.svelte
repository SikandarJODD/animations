<script lang="ts">
	import * as Frame from "#lib/components/ui/frame/index.js";
	import shield from "./coreload-shield.svg";
</script>

<a
	href="https://coreload.com/bhide"
	rel="sponsored"
	class="group block w-full rounded-2xl font-mono text-[#30221d] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a83d18] dark:text-[#f2e6e0] dark:focus-visible:outline-[#ff7f4d]"
>
	<Frame.Root
		class="border border-[#f2d6c7] bg-[#fce7da] transition-colors group-hover:border-[#bd6848] dark:border-[#493027] dark:bg-[#2b1e19] dark:group-hover:border-[#c26948]"
	>
		<Frame.Panel
			class="border-[#f2d6c7] bg-[#fff4ed] p-3 dark:border-[#493027] dark:bg-[#1e1715]"
		>
			<span class="flex items-center gap-2 text-xs text-[#75432f] dark:text-[#b4b4be]">
				<svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true" class="shrink-0">
					<rect x="2" y="8" width="7" height="3.5" rx="1.75" fill="currentColor" />
					<rect x="0" y="14.25" width="9" height="3.5" rx="1.75" fill="currentColor" />
					<rect x="4" y="20.5" width="5" height="3.5" rx="1.75" fill="currentColor" />
					<rect x="12" y="6" width="20" height="20" rx="5" fill="#ff5b1f" />
				</svg>
				<span>Sponsored by <strong class="font-semibold">coreload</strong></span>
			</span>
			<span class="mt-2 block text-sm leading-snug font-medium">
				2× faster CI. Up to 14× cheaper than <span class="block">GitHub.</span>
			</span>
			<span class="absolute right-1 bottom-1">
				<span
					class="security-label flex h-5 items-center gap-1 rounded-full bg-[#dff5e9] pl-2 text-[11px] leading-none text-[#17563f] dark:bg-[#202f27] dark:text-[#a9d9bc]"
				>
					<span>SOC 2 Type 1</span>
					<span
						class="grid size-5 shrink-0 place-items-center rounded-full border border-[#80c7a4] bg-[#c7eed9] text-[#08704d] dark:border-[#365444] dark:bg-transparent dark:text-inherit"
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
			<span
				class="block text-xs leading-snug font-semibold text-[#a83d18] dark:text-[#ff7f4d]"
			>
				#1 on RunnersBench
			</span>
			<span class="mt-1 block text-xs leading-snug text-[#75432f] dark:text-[#b4b4be]">
				Linux x64 · fastest &amp; lowest pay-as-you-go cost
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

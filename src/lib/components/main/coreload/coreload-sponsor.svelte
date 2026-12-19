<script lang="ts">
	import shield from "./coreload-shield.svg";
</script>

<a
	href="https://coreload.com/bhide"
	rel="sponsored"
	class="group block w-full rounded-xl border border-[#f2d6c7] bg-[#fff4ed] p-3 font-mono text-[#30221d] transition-colors outline-none hover:border-[#bd6848] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a83d18] dark:border-[#493027] dark:bg-[#1e1715] dark:text-[#f2e6e0] dark:hover:border-[#c26948] dark:focus-visible:outline-[#ff7f4d]"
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
	<span class="mt-2 block text-sm leading-snug font-medium"
		>2× faster CI. Up to 14× cheaper than GitHub.</span
	>
	<span class="mt-2 block">
		<span class="block text-xs leading-snug font-semibold text-[#a83d18] dark:text-[#ff7f4d]">
			#1 on RunnersBench
		</span>
		<span class="mt-1 block text-xs leading-snug text-[#75432f] dark:text-[#b4b4be]">
			Linux x64 · fastest &amp; lowest pay-as-you-go cost
		</span>
		<span class="mt-1.5 flex justify-end">
			<span
				class="security-label inline-flex h-5 items-center gap-1.5 rounded-full bg-[#e4f4e9] pr-1 pl-2 text-[11px] leading-none text-[#235b42] transition-[clip-path] duration-180 ease-out motion-reduce:transition-none dark:bg-[#202f27] dark:text-[#a9d9bc]"
			>
				<span>SOC 2 Type 1</span>
				<span
					style:mask-image={`url("${shield}")`}
					class="size-3 shrink-0 bg-current mask-contain mask-no-repeat"
					aria-hidden="true"
				></span>
			</span>
		</span>
	</span>
</a>

<style>
	a {
		corner-shape: superellipse(1.2);
	}

	.security-label {
		clip-path: inset(0 round 999px);
	}

	@media (hover: hover) {
		a:not(:hover, :focus-visible) .security-label {
			clip-path: inset(0 0 0 calc(100% - 1.25rem) round 999px);
		}
	}
</style>

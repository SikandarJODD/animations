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
									<li class="border-b border-neutral-500/50 pt-2 pb-1 text-black">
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

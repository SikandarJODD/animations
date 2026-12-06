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

<div class="relative flex h-[500px] w-full items-center justify-center bg-white text-neutral-950">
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
						{#if isOpen}<X class="h-5 w-5" />{:else}<Menu class="h-5 w-5" />{/if}
					</motion.div>
				{/key}
			</AnimatePresence>
		</motion.button>
	</div>

	<p>Open the menu in the top-left corner</p>
</div>

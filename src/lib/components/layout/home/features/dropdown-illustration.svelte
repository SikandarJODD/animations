<script lang="ts">
	import CircleQuestionMark from "@lucide/svelte/icons/circle-question-mark";
	import Ellipsis from "@lucide/svelte/icons/ellipsis";
	import LogOut from "@lucide/svelte/icons/log-out";
	import MessageCircle from "@lucide/svelte/icons/message-circle";
	import Plus from "@lucide/svelte/icons/plus";
	import Settings from "@lucide/svelte/icons/settings";
	import Settings2 from "@lucide/svelte/icons/settings-2";
	import User from "@lucide/svelte/icons/user";

	const accounts = [
		{ id: 47919550, name: "Méschac Irung" },
		{ id: 31113941, name: "Bernard Ng" },
		{ id: 68236786, name: "Theo Ng" },
		{ id: 99137927, name: "Glodie Ng" },
	];

	const menuGroups = [
		[{ label: "Preferences", icon: Settings2 }],
		[
			{ label: "Help", icon: CircleQuestionMark },
			{ label: "Send feedback", icon: MessageCircle },
		],
		[
			{ label: "My account", icon: User },
			{ label: "Settings", icon: Settings },
		],
		[{ label: "Sign out", icon: LogOut }],
	];
</script>

<div class="flex min-w-0 items-center" aria-hidden="true">
	<div
		class="bg-muted/25 text-foreground flex min-w-0 items-center gap-2 border-y mask-[linear-gradient(to_left,black_15%,transparent)] py-2 pr-1 pl-2 text-sm"
	>
		<span class="truncate">Oxymor NS</span>
		<span class="hidden px-2 sm:inline">$39</span>
		<span class="bg-foreground/3 grid size-9 shrink-0 place-items-center rounded-md">
			<Ellipsis class="size-4" />
		</span>
	</div>

	<div class="-mt-4 -ml-2 w-64 max-w-[72%] shrink-0 mask-b-from-50% mask-b-to-100% p-4 pb-0">
		<div
			class="bg-popover text-popover-foreground ring-border overflow-hidden rounded-2xl p-1 text-sm shadow-xl ring-1 shadow-black/10"
		>
			{#each accounts as { id, name } (id)}
				<div class="hover:bg-foreground/5 flex items-center gap-2 rounded-xl px-2 py-1">
					<img
						src={`https://avatars.githubusercontent.com/u/${id}?v=4`}
						alt=""
						width="16"
						height="16"
						loading="lazy"
						decoding="async"
						class="bg-muted ring-foreground/10 size-4 shrink-0 rounded-full object-cover ring-1"
					/>
					<span class="truncate">{name}</span>
				</div>
			{/each}

			<div class="hover:bg-foreground/5 flex h-7 items-center gap-2 rounded-xl px-2">
				<Plus class="size-4 shrink-0" />
				<span class="truncate">Add new account</span>
			</div>

			{#each menuGroups as group (group)}
				<hr class="border-border mx-2 my-1" />
				{#each group as { label, icon: Icon } (label)}
					<div class="hover:bg-foreground/5 flex h-7 items-center gap-2 rounded-xl px-2">
						<Icon class="size-4 shrink-0" />
						<span class="truncate">{label}</span>
					</div>
				{/each}
			{/each}
		</div>
	</div>
</div>

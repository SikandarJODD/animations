<script lang="ts">
	import BugIcon from "@lucide/svelte/icons/bug";
	import LightbulbIcon from "@lucide/svelte/icons/lightbulb";
	import MessageCircleIcon from "@lucide/svelte/icons/message-circle";
	import { github_repo } from "#lib/config/repo.js";
	let { class: className = "" }: { class?: string } = $props();

	const linkClass =
		"text-muted-foreground hover:text-foreground inline-flex items-center gap-2.5 transition-colors max-[1250px]:hover:bg-muted max-[1250px]:flex max-[1250px]:min-h-9 max-[1250px]:rounded-xl max-[1250px]:px-2";
	const iconClass = "size-3.5 shrink-0";
</script>

<div
	class={`border-border/60 min-[1250px]:mt-4 min-[1250px]:border-t min-[1250px]:pt-2.5 ${className}`}
>
	<h2 class="text-sm font-semibold min-[1250px]:text-xs min-[1250px]:font-medium">Contribute</h2>

	<nav aria-label="Contribute" class="mt-1 max-[1250px]:-mx-2 min-[1250px]:mt-3">
		<ul class="text-sm min-[1250px]:space-y-1.5 min-[1250px]:text-xs">
			<li>
				<a
					class={linkClass}
					href={`${github_repo.url}/issues/new?template=bug_report.md`}
					target="_blank"
					rel="noreferrer"
				>
					<BugIcon class={iconClass} aria-hidden="true" />
					<span>Report an issue</span>
				</a>
			</li>
			<li>
				<a
					class={linkClass}
					href={`${github_repo.url}/issues/new?template=feature_request.md`}
					target="_blank"
					rel="noreferrer"
				>
					<LightbulbIcon class={iconClass} aria-hidden="true" />
					<span>Request a feature</span>
				</a>
			</li>
			<li>
				<a
					class={linkClass}
					href="https://x.com/Sikandar_Bhide"
					target="_blank"
					rel="noreferrer"
				>
					<MessageCircleIcon class={iconClass} aria-hidden="true" />
					<span>DM me on X</span>
				</a>
			</li>
		</ul>
	</nav>
</div>

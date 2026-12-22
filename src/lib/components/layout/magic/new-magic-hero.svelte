<script lang="ts">
	import Button from "#lib/components/ui/button/button.svelte";
	import { FaviconLink } from "#lib/components/ui/favicon-link/index.js";
</script>

<section
	aria-labelledby="overview"
	class="font-docs dark:border-muted dark:bg-background @container relative flex min-h-[230px] items-center shadow-none md:m-1 md:rounded-[calc(1rem-2px)] md:border"
>
	<div class="w-full min-w-0 px-[clamp(1rem,5cqw,2.5rem)] py-8 @min-[48rem]:py-12">
		<div class="max-w-6xl">
			<h1
				id="overview"
				class="font-allo text-[clamp(1.75rem,5.5cqw,2.775rem)] leading-tight font-semibold text-balance"
			>
				Svelte Magic UI
			</h1>
			<p
				id="description"
				class="text-ink mt-3 text-[clamp(1.25rem,4.5cqw,2.25rem)] leading-tight font-semibold tracking-tight text-balance dark:text-emerald-500"
			>
				60+ Free and Open-Source animated components and effects
			</p>
			<div
				class="text-muted-foreground mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-sm @min-[40rem]:text-base"
			>
				<span>Built with</span>
				<FaviconLink
					href="https://svelte.dev/"
					faviconSrc="https://svelte.dev/favicon.png"
					class="m-0 border border-dashed border-[#FF3E00] bg-[#FF3E00]/4 pr-2 pl-1.5 text-sm font-medium text-[#FF3E00] hover:text-[#FF3E00] dark:border-orange-500/50 dark:bg-orange-800/20"
				>
					Svelte
				</FaviconLink>
				<FaviconLink
					href="https://tailwindcss.com/"
					faviconSrc="https://tailwindcss.com/favicon.ico"
					imageClass="rounded-xs"
					class="m-0 border border-dashed border-[#06B6D4] bg-[#06B6D4]/4 pr-2 pl-1.5 text-sm font-medium text-[#06B6D4] hover:text-[#06B6D4] dark:border-cyan-500/50 dark:bg-cyan-800/20"
				>
					Tailwind CSS
				</FaviconLink>
				<span class="inline-flex items-center gap-1.5">
					and
					<FaviconLink
						href="https://motion.hyprsonic.dev/"
						faviconSrc="https://motion.hyprsonic.dev/favicon.ico"
						class="m-0 border border-dashed border-[#F43F5E]/60 bg-[#F43F5E]/4 px-1.5 text-sm text-[#F43F5E]/90 hover:text-[#F43F5E] dark:border-pink-500/50 dark:bg-pink-800/20 dark:text-[#F43F5E]/80"
						>Motion Svelte</FaviconLink
					>
				</span>
			</div>
			<!-- <div class="mt-6 flex flex-wrap gap-3">
				<Button href="/kit/hero" size="lg" class="rounded-full px-6 text-base"
					>Explore blocks</Button
				>
				<Button
					href="https://github.com/SikandarJODD/cnblocks"
					target="_blank"
					rel="noopener noreferrer"
					size="lg"
					variant="outline"
					class="rounded-full px-4 text-base shadow-none"
				>
					<Github />
					Start on Github
				</Button>
			</div> -->
		</div>
		<div class="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 @min-[48rem]:contents">
			<Button
				href="https://github.com/SikandarJODD/animations"
				target="_blank"
				rel="noopener noreferrer"
				variant="secondary"
				size="sm"
				class="text-muted-foreground hover:text-primary/80 min-h-9 rounded-lg shadow-none [corner-shape:superellipse(1)] @min-[48rem]:absolute @min-[48rem]:right-1 @min-[48rem]:bottom-1 @min-[48rem]:min-h-0"
				aria-label="View Svelte Animations on GitHub"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					role="img"
					width="1em"
					height="1em"
					fill="currentColor"
					viewBox="0 0 256 256"
					><rect width="256" height="256" fill="none"></rect><path
						d="M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.72,41.72,0,0,1,200,104Z"
					></path></svg
				>
				Github
			</Button>
			<p
				class="text-muted-foreground flex flex-wrap items-center gap-x-1 text-sm @min-[48rem]:absolute @min-[48rem]:top-2 @min-[48rem]:right-2.5"
			>
				Built by <FaviconLink
					href="https://bhide.dev"
					class="m-0"
					imageClass="rounded-full"
					target="_blank"
					rel="noreferrer"
				>
					Bhide Svelte
				</FaviconLink>
			</p>
		</div>
	</div>
</section>

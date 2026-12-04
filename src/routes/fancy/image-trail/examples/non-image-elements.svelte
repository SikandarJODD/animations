<script lang="ts">
	import { ImageTrail, ImageTrailItem } from "#lib/components/fancy/image-trail/index.js";
	import { exampleImages } from "#lib/utils/demo-image.js";
</script>

<div class="relative h-[620px] w-full overflow-hidden bg-white text-neutral-950">
	<ImageTrail
		threshold={60}
		keyframes={{ opacity: [0, 1, 1, 0], scale: [1, 1, 0] }}
		keyframesOptions={{ duration: 1 }}
		repeatChildren={2}
	>
		<ImageTrailItem>
			<div class="aspect-square w-20 overflow-hidden bg-orange-500 sm:w-28">
				<img
					src={exampleImages[0].url}
					alt={exampleImages[0].title}
					class="h-full w-full object-cover"
				/>
			</div>
		</ImageTrailItem>
		<ImageTrailItem>
			<svg class="h-28 w-20" viewBox="0 0 80 112" fill="none" aria-label="Abstract leaf">
				<path
					d="M40 108C15 87 8 57 22 30C29 16 41 8 61 4C66 29 62 50 48 68C39 80 35 92 40 108Z"
					fill="#f97316"
				/>
				<path d="M40 104C38 74 44 46 59 15" stroke="#111827" stroke-width="3" />
			</svg>
		</ImageTrailItem>
		<ImageTrailItem>
			<div class="aspect-[9/16] w-20 overflow-hidden sm:w-28">
				<video
					src="https://cdn.cosmos.so/96ae0b34-289d-489d-94a1-c68925ddd3a9.mp4"
					class="h-full w-full object-cover"
					autoplay
					muted
					playsinline
					loop
				></video>
			</div>
		</ImageTrailItem>
		<ImageTrailItem>
			<div
				class="grid aspect-video w-28 place-items-center border border-black bg-white p-2 text-center text-sm sm:w-36 sm:text-base"
			>
				Just a simple div
			</div>
		</ImageTrailItem>
	</ImageTrail>
	<p class="pointer-events-none absolute top-4 left-6 z-100 font-medium sm:text-lg">
		Move your cursor
	</p>
</div>

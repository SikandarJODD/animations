<script lang="ts">
	import { Float } from "#lib/components/fancy/float/index.js";
	import { exampleImages } from "#lib/utils/demo-image.js";
	import { motion, useReducedMotion } from "motion-sv";

	const reducedMotion = useReducedMotion();
	const album = exampleImages[4];
</script>

<div
	class="flex h-150 w-full flex-col items-center justify-center bg-white text-neutral-900 dark:bg-neutral-950 dark:text-white"
>
	<motion.div
		initial={reducedMotion.current ? false : { opacity: 0, y: 20 }}
		animate={{ opacity: 1, y: 0 }}
		transition={{ duration: reducedMotion.current ? 0 : 0.25, delay: 0.5, ease: "easeOut" }}
	>
		<Float amplitude={[5, 14, 10]} rotationRange={[3, 3, 2]}>
			<a
				href={album.link}
				class="block size-32 overflow-hidden shadow-2xl motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:scale-105 sm:size-40 md:size-48"
			>
				<img src={album.url} alt={album.title} class="size-full object-cover" />
			</a>
		</Float>
	</motion.div>

	<motion.h2
		class="z-10 pt-8 text-xl sm:pt-12 sm:text-3xl md:pt-16 md:text-4xl"
		initial={reducedMotion.current ? false : { opacity: 0, y: 20 }}
		animate={{ opacity: 1, y: 0 }}
		transition={{ duration: reducedMotion.current ? 0 : 0.25, delay: 0.7, ease: "easeOut" }}
	>
		Album of the week
	</motion.h2>
</div>

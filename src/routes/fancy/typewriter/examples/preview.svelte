<script lang="ts">
	import { Typewriter } from "#lib/components/fancy/typewriter/index.js";
</script>

<div
	class="flex h-[500px] w-full items-start justify-start overflow-hidden bg-white p-8 pt-40 text-xl font-normal text-neutral-950 sm:p-16 sm:pt-48 sm:text-2xl md:text-3xl lg:text-4xl"
>
	<p class="whitespace-pre-wrap">
		<span>We're born 🌞 to </span>
		<Typewriter
			text={[
				"experience",
				"dance",
				"love",
				"be alive",
				"create things that make the world a better place",
			]}
			speed={70}
			class="text-pretty text-yellow-500"
			waitTime={1500}
			deleteSpeed={40}
			cursorChar="_"
		/>
	</p>
</div>

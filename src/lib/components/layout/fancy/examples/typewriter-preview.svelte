<script lang="ts">
	import { Typewriter } from "#lib/components/fancy/typewriter/index.js";
</script>

<div class="flex min-h-80 items-center bg-white px-8 text-2xl text-neutral-950 sm:px-12 sm:text-4xl">
	<p>
		<span>Make it </span>
		<Typewriter
			text={["move.", "float.", "breathe.", "feel alive."]}
			speed={70}
			waitTime={1200}
			deleteSpeed={40}
			class="text-orange-500"
			cursorChar="_"
		/>
	</p>
</div>

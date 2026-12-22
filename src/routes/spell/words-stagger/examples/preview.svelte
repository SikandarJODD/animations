<script lang="ts">
	import { WordsStagger } from "#lib/components/spell/words-stagger/index.js";
</script>

<WordsStagger
	class="max-w-[28ch] text-2xl leading-tight font-medium tracking-tight md:text-4xl"
	stagger={0.12}
	triggerOnView
	once={false}
>
	Each word comes into focus a beat after the last.
</WordsStagger>

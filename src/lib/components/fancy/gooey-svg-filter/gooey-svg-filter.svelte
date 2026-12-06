<script lang="ts">
	type Props = {
		id: string;
		strength: number;
	};
	let { id = "gooey-filter", strength = 10 }: Props = $props();
</script>

<svg class="absolute hidden">
	<defs>
		<filter {id}>
			<feGaussianBlur in="SourceGraphic" stdDeviation={strength} result="blur-sm" />
			<feColorMatrix
				in="blur-sm"
				type="matrix"
				values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
				result="goo"
			/>
			<feComposite in="SourceGraphic" in2="goo" operator="atop" />
		</filter>
	</defs>
</svg>

<script lang="ts">
	import { MarqueeAlongSvgPath } from "#lib/components/fancy/marquee-along-svg-path/index.js";

	const path =
		"M1 209.434C58.5872 255.935 387.926 325.938 482.583 209.434C600.905 63.8051 525.516 -43.2211 427.332 19.9613C329.149 83.1436 352.902 242.723 515.041 267.302C644.752 286.966 943.56 181.94 995 156.5";

	const imageIds = [
		"b9909337-7a53-48bc-9672-33fbd0f040a1",
		"ecdc9dd7-2862-4c28-abb1-dcc0947390f3",
		"79de41ec-baa4-4ac0-a9a4-c090005ca640",
		"1a18b312-21cd-4484-bce5-9fb7ed1c5e01",
		"d765f64f-7a66-462f-8b2d-3d7bc8d7db55",
		"6b9f08ea-f0c5-471f-a620-71221ff1fb65",
		"40a09525-4b00-4666-86f0-3c45f5d77605",
		"14f05ab6-b4d0-4605-9007-8a2190a249d0",
		"d05009a2-a2f8-4a4c-a0de-e1b0379dddb8",
		"ba646e35-efc2-494a-961b-b40f597e6fc9",
		"e899f9c3-ed48-4899-8c16-fbd5a60705da",
		"24e83c11-c607-45cd-88fb-5059960b56a0",
		"cd346bce-f415-4ea7-8060-99c5f7c1741a",
	];
</script>

<div class="h-full min-h-64 w-full overflow-hidden bg-zinc-50 dark:bg-zinc-950">
	<MarqueeAlongSvgPath
		items={imageIds}
		{path}
		viewBox="0 0 996 330"
		baseVelocity={8}
		slowdownOnHover
		draggable
		repeat={2}
		dragSensitivity={0.1}
		class="size-full scale-105"
		responsive
		grabCursor
	>
		{#snippet children(id, index)}
			<img
				src={`https://cdn.cosmos.so/${id}?format=jpeg`}
				alt={`Artwork ${index + 1}`}
				class="w-14 object-cover transition-transform duration-300 hover:scale-150"
				decoding="async"
				draggable={false}
			/>
		{/snippet}
	</MarqueeAlongSvgPath>
</div>

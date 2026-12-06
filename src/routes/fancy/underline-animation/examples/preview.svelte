<script lang="ts">
	import {
		CenterUnderline,
		ComesInGoesOutUnderline,
		GoesOutComesInUnderline,
	} from "#lib/components/fancy/underline-animation/index.js";
</script>

<div class="flex h-100 w-full flex-col items-center justify-center bg-white">
	<div
		class="font-overused-grotesk flex h-full flex-row items-start gap-8 py-20 text-sm text-[#0015ff] uppercase sm:text-lg md:text-xl lg:text-2xl"
	>
		<div>Contact</div>
		<ul class="flex h-full flex-col gap-1">
			<li>
				<CenterUnderline as="a" href="https://www.linkedin.com">LinkedIn</CenterUnderline>
			</li>
			<li>
				<ComesInGoesOutUnderline as="a" href="https://www.instagram.com" direction="right">
					Instagram
				</ComesInGoesOutUnderline>
			</li>
			<li>
				<ComesInGoesOutUnderline as="a" href="https://x.com" direction="left">
					X (Twitter)
				</ComesInGoesOutUnderline>
			</li>
			<li class="pt-12">
				<ul class="flex flex-col gap-1">
					<li>
						<GoesOutComesInUnderline
							as="a"
							href="mailto:fancy@fancy.dev"
							direction="left"
						>
							fancy@fancy.dev
						</GoesOutComesInUnderline>
					</li>
					<li>
						<GoesOutComesInUnderline
							as="a"
							href="mailto:hello@fancy.dev"
							direction="right"
						>
							hello@fancy.dev
						</GoesOutComesInUnderline>
					</li>
				</ul>
			</li>
		</ul>
	</div>
</div>

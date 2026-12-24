<script lang="ts">
	import FancyHero from "#lib/components/layout/fancy/fancy-hero.svelte";
	import FancyShowcase from "#lib/components/layout/fancy/showcase/fancy-showcase.svelte";
	import { seo_config } from "#lib/config/seo.js";
	import { JsonLd, MetaTags } from "svelte-meta-tags";

	const title = "Svelte Fancy Components";
	const description =
		"Explore Svelte Fancy Components, a collection of expressive text and media-driven components for Svelte 5 with distinctive interaction design.";
	const keywords = [
		"Svelte Fancy Components",
		"Svelte text animations",
		"Svelte media components",
		"expressive Svelte UI",
		"Svelte motion components",
		"interactive typography",
		"creative Svelte components",
		"Svelte 5 animation library",
	];
	const socialImage = {
		url: `${seo_config.url}/fancy-og.png`,
		secureUrl: `${seo_config.url}/fancy-og.png`,
		type: "image/png",
		width: 1200,
		height: 630,
		alt: "Svelte Fancy Components",
	};

	const canonical = `${seo_config.url}/fancy`;
	const jsonLd = {
		"@graph": [
			{
				"@type": "CollectionPage",
				"@id": `${canonical}#webpage`,
				name: title,
				description,
				url: canonical,
				isPartOf: { "@id": `${seo_config.url}/#website` },
				breadcrumb: { "@id": `${canonical}#breadcrumb` },
				about: { "@type": "Thing", name: "Creative Svelte 5 components" },
				inLanguage: "en",
			},
			{
				"@type": "BreadcrumbList",
				"@id": `${canonical}#breadcrumb`,
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: "Svelte Animations",
						item: `${seo_config.url}/`,
					},
					{ "@type": "ListItem", position: 2, name: title, item: canonical },
				],
			},
		],
	};
</script>

<MetaTags
	{title}
	titleTemplate="%s | Svelte Animations"
	{description}
	{keywords}
	{canonical}
	robots="index,follow"
	additionalRobotsProps={{ maxSnippet: -1, maxImagePreview: "large", maxVideoPreview: -1 }}
	openGraph={{
		type: "website",
		url: canonical,
		title: `${title} | Svelte Animations`,
		description,
		locale: "en_US",
		siteName: seo_config.site_name,
		images: [socialImage],
	}}
	twitter={{
		cardType: "summary_large_image",
		site: "@Sikandar_Bhide",
		creator: "@Sikandar_Bhide",
		title: `${title} | Svelte Animations`,
		description,
		image: socialImage.url,
		imageAlt: socialImage.alt,
	}}
	additionalMetaTags={[{ name: "author", content: "Sikandar Bhide" }]}
/>
<JsonLd schema={jsonLd} />

<div class="mx-auto w-full max-w-[112rem] min-w-0 px-3 pb-4 md:px-2 md:pt-2">
	<FancyHero />
	<FancyShowcase />
</div>

import { seo_config } from "#lib/config/seo.js";
import type { SEO } from "#lib/types/seo.js";

export const SPELL_TITLE_TEMPLATE = "%s | Svelte Spell UI";

export const SPELL_SOCIAL_IMAGE = {
	url: "https://sv-animations.vercel.app/spell-og.png",
	width: 1200,
	height: 630,
	alt: "Svelte Spell UI",
} as const;

const componentImageAlt: Record<string, string | undefined> = {
	"animated-checkbox": "A three-task checklist with animated checkmarks and strike-through text",
	badge: "Default, secondary, outline, and destructive badge styles in a row",
	"bar-spinner": "A circular loading spinner made of twelve fading bars",
	"blur-reveal": "The phrase You can just ship things coming into focus word by word",
	"color-selector": "A row of five color swatches with the teal swatch selected",
	"exploding-input": "Particles bursting upward from newly typed letters in an input",
	"gradient-wave-text": "A moving gradient illuminating the phrase Just ship things",
	"highlighted-text": "An inline highlight sweeping over the words can and ship things",
	kbd: "Keyboard shortcut keys for Alt, Enter, Space, Ctrl plus J, H, and Up",
	"label-input": "An email input with its label floating above the entered address",
	"logo-carousel": "Four logos in the active group of the logo carousel",
	"randomized-text": "The Introducing Spell UI headline and paragraph in a randomized reveal",
	signature: "A handwritten Rich Harris signature from the drawing animation",
	"slide-up-text": "Words sliding upward into view in the phrase You can just ship things",
	"spotify-card": "The Spotify preview component with cover artwork and track details",
	"text-marquee": "A vertical list of names beside a fixed sv-animations prefix",
	"words-stagger": "A sentence appearing one word at a time with staggered blur and lift",
};

export function getSpellOgImages(pathname: string, images: SEO["images"]): SEO["images"] {
	const slug = pathname.match(/^\/spell\/([^/]+)$/)?.[1];
	const alt =
		slug && Object.hasOwn(componentImageAlt, slug) ? componentImageAlt[slug] : undefined;
	if (!alt || images?.some((image) => image.url !== SPELL_SOCIAL_IMAGE.url)) return undefined;

	return [
		{
			url: new URL(`/og/spell/${slug}.png`, seo_config.url).href,
			width: 1200,
			height: 630,
			alt,
		},
	];
}

export const SPELL_DEFAULT_KEYWORDS = [
	"Svelte Spell UI",
	"Spell UI for Svelte",
	"Svelte 5 components",
	"Svelte component library",
	"design engineering UI",
	"Tailwind CSS components",
	"Motion SV animations",
	"responsive Svelte components",
	"accessible Svelte UI",
	"open source Svelte components",
];

export function buildSpellKeywords(
	keywords: readonly string[] = [],
	extra: readonly string[] = []
) {
	return [...new Set([...extra, ...keywords, ...SPELL_DEFAULT_KEYWORDS])];
}

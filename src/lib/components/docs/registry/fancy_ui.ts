export type FancyBadgeType = "Beta" | "New" | "Updated";

export type FancyCategory = "Getting Started" | "Components";

export interface FancyComponent {
	id: string;
	name: string;
	href: string;
	category: FancyCategory;
	desc?: string;
	badge?: FancyBadgeType;
}

export const fancyUIComponents: FancyComponent[] = [
	{
		id: "overview",
		name: "Overview",
		href: "/fancy",
		category: "Getting Started",
		desc: "A landing page for Svelte Fancy Components with a minimal introduction and collection overview.",
	},
	{
		id: "introduction",
		name: "Introduction",
		href: "/fancy/introduction",
		category: "Getting Started",
		desc: "Learn what Svelte Fancy Components is, why it exists, and where the original work comes from.",
	},
	{
		id: "media-between-text",
		name: "Media Between Text",
		href: "/fancy/media-between-text",
		category: "Components",
		desc: "Reveal image or video media between two pieces of text with hover, view, or manual triggers.",
	},
	{
		id: "letter-swap",
		name: "Letter Swap",
		href: "/fancy/letter-swap",
		category: "Components",
		desc: "Slide each letter into a second copy on hover with directional staggered motion.",
	},
	{
		id: "letter-3d-swap",
		name: "Letter 3D Swap",
		href: "/fancy/letter-3d-swap",
		category: "Components",
		desc: "Rotate each character on hover with a 3D flip and configurable stagger direction.",
	},
	{
		id: "random-letter-swap",
		name: "Random Letter Swap",
		href: "/fancy/random-letter-swap",
		category: "Components",
		desc: "Reveal a second letter layer in a shuffled hover order for a randomized swap effect.",
	},
	{
		id: "scramble-hover",
		name: "Scramble Hover",
		href: "/fancy/scramble-hover",
		category: "Components",
		desc: "Scramble text on hover with sequential or iterative reveals and custom character sets.",
	},
	{
		id: "scramble-in",
		name: "Scramble In",
		href: "/fancy/scramble-in",
		category: "Components",
		desc: "Animate text in by revealing real characters through a configurable scramble pass.",
	},
	{
		id: "text-along-path",
		name: "Text Along Path",
		href: "/fancy/text-along-path",
		category: "Components",
		desc: "Render animated text that loops or tracks scroll progress along any SVG path.",
	},
	{
		id: "marquee-along-svg-path",
		name: "Marquee Along SVG Path",
		href: "/fancy/marquee-along-svg-path",
		category: "Components",
		desc: "A component that scrolls html elements along an SVG path.",
		badge: "New",
	},
	{
		id: "text-highlighter",
		name: "Text Highlighter",
		href: "/fancy/text-highlighter",
		category: "Components",
		desc: "Sweep a highlight background across inline text on hover, in view, or on demand.",
	},
	{
		id: "text-rotate",
		name: "Text Rotate",
		href: "/fancy/text-rotate",
		category: "Components",
		desc: "Rotate through multiple text strings with per-character, per-word, or per-line motion and imperative controls.",
	},
	{
		id: "underline-to-background",
		name: "Underline To Background",
		href: "/fancy/underline-to-background",
		category: "Components",
		desc: "Expand an underline into a full background fill while transitioning the text color.",
	},
	{
		id: "vertical-cut-reveal",
		name: "Vertical Cut Reveal",
		href: "/fancy/vertical-cut-reveal",
		category: "Components",
		desc: "Reveal text from vertical cuts with word, character, or line-based staggering.",
	},
	{
		id: "animated-gradient-svg",
		name: "Animated Gradient SVG",
		href: "/fancy/animated-gradient-svg",
		category: "Components",
		desc: "Create animated gradient effects using SVG filters and animations.",
	},
	{
		id: "pixel-trail",
		name: "Pixel Trail",
		href: "/fancy/pixel-trail",
		category: "Components",
		desc: "A pixelated trail effect that recolors grid pixels as you move your cursor.",
	},
	{
		id: "parallax-floating",
		name: "Parallax Floating",
		href: "/fancy/parallax-floating",
		category: "Components",
		desc: "Create layered parallax movement that responds smoothly to pointer and touch input.",
		badge: "New",
	},
	{
		id: "pixelate-svg-filter",
		name: "Pixelate SVG Filter",
		href: "/fancy/pixelate-svg-filter",
		category: "Components",
		desc: "A pixelated effect that can be applied to any element using an SVG filter.",
	},
	{
		id: "box-carousel",
		name: "Box Carousel",
		href: "/fancy/box-carousel",
		category: "Components",
		desc: "A 3D carousel component that displays items in a rotating box/cube layout with drag support and smooth animations.",
		badge: "New",
	},
	{
		id: "breathing-text",
		name: "Breathing Text",
		href: "/fancy/breathing-text",
		category: "Components",
		desc: "A text component that animates the font variation settings of letters in a breathing effect continuously. Works only with variable fonts.",
		badge: "New",
	},
	{
		id: "circling-elements",
		name: "Circling Elements",
		href: "/fancy/circling-elements",
		category: "Components",
		desc: "A component that animates elements around a circular path.",
		badge: "New",
	},
	{
		id: "cursor-attractor-and-gravity",
		name: "Cursor Attractor And Gravity",
		href: "/fancy/cursor-attractor-and-gravity",
		category: "Components",
		desc: "A set of wrapper components for creating physics-based attractors and gravity animations with Matter.js.",
		badge: "New",
	},
	{
		id: "drag-elements",
		name: "Drag Elements",
		href: "/fancy/drag-elements",
		category: "Components",
		desc: "Drag any HTML element — image, div, video — around freely in a container.",
		badge: "New",
	},
	{
		id: "float",
		name: "Float",
		href: "/fancy/float",
		category: "Components",
		desc: "Make any element gently float and rotate in three dimensions.",
		badge: "New",
	},
	{
		id: "gooey-svg-filter",
		name: "Gooey SVG Filter",
		href: "/fancy/gooey-svg-filter",
		category: "Components",
		desc: "An SVG filter that blends nearby elements into a fluid, gooey surface.",
		badge: "New",
	},
	{
		id: "image-trail",
		name: "Image Trail",
		href: "/fancy/image-trail",
		category: "Components",
		desc: "A component that creates a trail effect on cursor/touch movement. Works also with videos, SVGs, or any type of HTML elements.",
		badge: "New",
	},
	// {
	// 	id: "letter-swap-ping-pong",
	// 	name: "Letter Swap Ping Pong",
	// 	href: "/fancy/letter-swap-ping-pong",
	// 	category: "Components",
	// 	desc: "Swap letters vertically on hover, then return them when the pointer leaves.",
	// 	badge: "New",
	// },
	{
		id: "number-ticker",
		name: "Number Ticker",
		href: "/fancy/number-ticker",
		category: "Components",
		desc: "A component that animates a number from one value to another.",
		badge: "New",
	},
	// {
	// 	id: "random-letter-swap-ping-pong",
	// 	name: "Random Letter Swap Ping Pong",
	// 	href: "/fancy/random-letter-swap-ping-pong",
	// 	category: "Components",
	// 	desc: "Swap letters vertically in a randomized order and restore them in the same sequence.",
	// 	badge: "New",
	// },
	{
		id: "scroll-and-swap",
		name: "Scroll And Swap",
		href: "/fancy/scroll-and-swap",
		category: "Components",
		desc: "A text component that swaps the letters vertically on scroll.",
		badge: "New",
	},
	{
		id: "stacking-cards",
		name: "Stacking Cards",
		href: "/fancy/stacking-cards",
		category: "Components",
		desc: "A component used in websites to display layered cards that stack on top of one another, often with interactive animations.",
		badge: "New",
	},
	{
		id: "typewriter",
		name: "Typewriter",
		href: "/fancy/typewriter",
		category: "Components",
		desc: "A component that types out a text, one letter at a time.",
		badge: "New",
	},
	{
		id: "underline-animation",
		name: "Underline Animation",
		href: "/fancy/underline-animation",
		category: "Components",
		desc: "A component that animates a text underline.",
		badge: "New",
	},
	{
		id: "variable-font-and-cursor",
		name: "Variable Font And Cursor",
		href: "/fancy/variable-font-and-cursor",
		category: "Components",
		desc: "A text component that animates the font variation settings based on the cursor position. Works only with variable fonts.",
		badge: "New",
	},
	{
		id: "variable-font-cursor-proximity",
		name: "Variable Font Cursor Proximity",
		href: "/fancy/variable-font-cursor-proximity",
		category: "Components",
		desc: "A text component that animates the font variation settings of letters based on the cursor proximity. Works only with variable fonts.",
		badge: "New",
	},
	{
		id: "variable-font-hover-by-letter",
		name: "Variable Font Hover By Letter",
		href: "/fancy/variable-font-hover-by-letter",
		category: "Components",
		desc: "A text component that animates the font variation settings of letters. Works only with variable fonts.",
		badge: "New",
	},
	{
		id: "variable-font-hover-by-random-letter",
		name: "Variable Font Hover By Random Letter",
		href: "/fancy/variable-font-hover-by-random-letter",
		category: "Components",
		desc: "A text component that animates the font variation settings of letters in a random order. Works only with variable fonts.",
		badge: "New",
	},
];

const fancyUICategoryOrder: FancyCategory[] = ["Getting Started", "Components"];

export const fancyUISidebarGroups = fancyUICategoryOrder
	.map((title) => ({
		title,
		items: fancyUIComponents.filter((item) => item.category === title),
	}))
	.filter((group) => group.items.length > 0);

export function getPrevNext(currentId: string) {
	const index = fancyUIComponents.findIndex((component) => component.id === currentId);

	return {
		prev: index > 0 ? fancyUIComponents[index - 1] : null,
		next: index < fancyUIComponents.length - 1 ? fancyUIComponents[index + 1] : null,
	};
}

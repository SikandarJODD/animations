import { seo_config } from "#lib/config/seo.js";
import type { SEO } from "#lib/types/seo.js";

const componentImageAlt: Record<string, string | undefined> = {
	"animated-background": "An animated selection highlight behind a row of navigation icons",
	"animated-list": "Animated List demo. Reveal list items one at a time with staggered motion.",
	"avatar-circles": "Overlapping profile avatars with a count for additional people",
	"bento-grid": "Bento Grid demo. Arrange feature cards across different row and column spans.",
	dock: "Dock demo. A row of icons that magnify as the pointer passes over.",
	"dotted-map": "Dotted Map demo. Plot locations on a dotted world map.",
	flow: "Flow diagram with a start node, two parallel branches, and an end node",
	globe: "Globe demo. A draggable 3D globe with custom location markers.",
	"hero-video-dialog": "A video thumbnail with a centered play button",
	"icon-cloud": "Icon Cloud demo. Arrange icons on a rotating, draggable sphere.",
	lens: "Lens demo. Magnify a section of an image as the pointer moves.",
	marquee: "Marquee demo. Loop cards, text, or images in a scrolling strip.",
	"orbiting-circles": "Orbiting Circles demo. Set icons in motion along circular paths.",
	pointer: "Pointer demo. Replace the default pointer with an animated shape.",
	"progressive-blur": "Progressive Blur demo. Fade content into a blur along one edge.",
	separator: "Separator demo. Divide content with customizable lines.",
	"smooth-cursor": "Smooth Cursor demo. Give the pointer spring-driven motion.",
	"glyph-matrix": "Glyph Matrix demo. Fill a canvas with subtly shifting glyphs.",
	"animated-beam": "Animated Beam demo. Send a beam of light between connected elements.",
	"animated-theme-toggler":
		"Animated Theme Toggler demo. Switch between light and dark with a reveal animation.",
	"border-beam": "Border Beam demo. Trace a moving highlight around a component’s border.",
	"glare-hover": "Glare Hover demo. Sweep a reflection across a surface on hover.",
	"magic-card": "Magic Card demo. Follow the pointer with a soft card spotlight.",
	meteors: "Meteors demo. Draw moving meteor trails behind your content.",
	"shine-border": "Shine Border demo. Cycle a highlight along the edge of a surface.",
	"blur-fade": "Blur Fade demo. Bring content into focus as it fades into view.",
	"animated-gradient-text":
		"Animated Gradient Text demo. Move a color gradient through a line of text.",
	"animated-shiny-text": "Animated Shiny Text demo. Sweep a narrow highlight across text.",
	"aurora-text": "Aurora Text demo. Give text a shifting, aurora-like gradient.",
	"dia-text-reveal": "Dia Text Reveal demo. Reveal text with a sweeping gradient.",
	"hyper-text": "Hyper Text demo. Scramble characters as text changes or appears.",
	"line-shadow-text": "Line Shadow Text demo. Add a moving, striped shadow behind text.",
	"morphing-text": "Morphing Text demo. Blend one word into the next.",
	"sparkles-text": "Sparkles Text demo. Animate small sparkles around a line of text.",
	"text-animate": "Text Animate demo. Animate text by line, word, or character.",
	"video-text": "The word OCEAN filled with a blue-green texture",
	"rainbow-button": "Rainbow Button demo. Give a button a moving rainbow edge.",
	"ripple-button": "Ripple Button demo. Send a ripple outward from the point you press.",
	"shimmer-button": "Shimmer Button demo. Sweep a highlight around a button.",
	"animated-grid-pattern":
		"Animated Grid Pattern demo. Animate individual cells in a skewed SVG grid.",
	"dot-pattern": "Dot Pattern demo. Make a dotted background with adjustable spacing.",
	"flickering-grid": "Flickering Grid demo. Vary cell brightness across a canvas grid.",
	"grid-pattern": "Grid Pattern demo. Build an SVG grid with configurable cells.",
	"hexagon-pattern": "Hexagon Pattern demo. Tile a surface with customizable hexagons.",
	"light-rays": "Light Rays demo. Cast soft animated rays across a background.",
	"noise-texture": "Noise Texture demo. Layer a subtle grain over a surface.",
	"retro-grid": "Retro Grid demo. Create a moving perspective-grid background.",
	ripple: "Ripple demo. Send concentric rings across a background.",
	"striped-pattern": "Striped Pattern demo. Fill a surface with angled, equally spaced stripes.",
	"animated-circular-progress-bar":
		"Animated Circular Progress Bar demo. Show progress as an animated circular gauge.",
	"arc-timeline": "Arc Timeline demo. Arrange milestones along a curved, interactive timeline.",
	backlight: "Backlight demo. Cast a soft glow around an image or element.",
	"cool-mode": "Cool Mode demo. Burst particles from a button on interaction.",
	dither: "Svelte Dither Component with a monochrome orb rendered in square dots under a spotlight",
	"dither-shader": "Dither Shader demo. Turn an image into an ordered dither pattern.",
	"file-tree": "File Tree demo. Show nested files and folders in a tree.",
	"interactive-hover-button":
		"Interactive Hover Button demo. Reveal a second button state on hover.",
	"motion-grid": "Motion Grid demo. Animate a compact grid inside a control.",
	"neon-gradient-card": "Neon Gradient Card demo. Frame a card with a neon gradient border.",
	"number-ticker": "Number Ticker demo. Animate a number as it counts to a new value.",
	"pixel-image": "Pixel Image demo. Reveal an image through a grid of pixels.",
	"pulsating-button": "Pulsating Button demo. Draw attention to a button with a rhythmic pulse.",
	"scroll-progress": "Scroll Progress demo. Track how far a reader has scrolled down the page.",
	"typing-animation": "Typing Animation demo. Reveal a line of text one character at a time.",
	"warp-background": "Warp Background demo. Add depth with a grid that warps behind content.",
	"word-rotate": "Word Rotate demo. Rotate through words in place.",
};

export function getMagicOgImages(pathname: string): SEO["images"] {
	const slug = pathname.match(/^\/magic\/docs\/components\/([^/]+)$/)?.[1];
	const alt =
		slug && Object.hasOwn(componentImageAlt, slug) ? componentImageAlt[slug] : undefined;
	if (!alt) return undefined;

	return [{ url: `${seo_config.url}/og/magic/${slug}.png`, width: 1200, height: 630, alt }];
}

import { seo_config } from "#lib/config/seo.js";
import type { SEO } from "#lib/types/seo.js";

const collectionImageUrl = new URL("/fancy-og.png", seo_config.url).href;
const componentImageAlt: Record<string, string | undefined> = {
	"media-between-text":
		"Media Between Text demo. Reveal an image or video between two pieces of text.",
	"letter-swap": "Letter Swap demo. Slide a second layer of letters into place on hover.",
	"letter-3d-swap": "Letter 3D Swap demo. Flip individual letters into place in 3D.",
	"random-letter-swap":
		"Random Letter Swap demo. Swap the letters in a different order on each hover.",
	"scramble-hover": "Scramble Hover demo. Scramble characters as the pointer passes over text.",
	"scramble-in": "Scramble In demo. Reveal a line of text through a scramble animation.",
	"text-along-path": "Text Along Path demo. Set text along a custom SVG curve.",
	"marquee-along-svg-path":
		"Colorful typographic artwork tiles following a looping SVG marquee path",
	"text-highlighter": "Text Highlighter demo. Sweep a highlight across inline text.",
	"text-rotate": "Text Rotate demo. Rotate through words or phrases in place.",
	"underline-to-background":
		"Underline To Background demo. Expand an underline into a background fill.",
	"vertical-cut-reveal": "Vertical Cut Reveal demo. Reveal words or letters from vertical cuts.",
	"animated-gradient-svg": "Animated Gradient SVG demo. Animate a gradient along an SVG shape.",
	"pixel-trail": "White pixel blocks trailing across a dark preview",
	"parallax-floating":
		"Parallax Floating demo. Move layers at different speeds as the pointer moves.",
	"pixelate-svg-filter":
		"Pixelate SVG Filter demo. Apply a pixelated SVG filter to text or media.",
	"box-carousel": "Box Carousel demo. Rotate images through the faces of a 3D box.",
	"breathing-text": "Breathing Text demo. Animate the weight and width of a variable font.",
	"circling-elements": "Circling Elements demo. Move elements along a circular path.",
	"cursor-attractor-and-gravity":
		"Cursor Attractor And Gravity demo. Make elements respond to cursor position and gravity.",
	"drag-elements": "Drag Elements demo. Move photos or other elements around a canvas.",
	float: "Float demo. Give elements a gentle 3D float and rotation.",
	"gooey-svg-filter": "Tabs melting into a single panel above a four-file list",
	"image-trail": "A trail of photos surrounding the word albums",
	"number-ticker": "Number Ticker demo. Animate between numbers with rolling digits.",
	"scroll-and-swap":
		"Scroll And Swap demo. Swap letters as the text moves through a scroll container.",
	"stacking-cards": "Stacking Cards demo. Layer cards as the reader scrolls through them.",
	typewriter: "Typewriter demo. Type and erase text one character at a time.",
	"underline-animation":
		"Underline Animation demo. Draw animated underlines beneath links or text.",
	"variable-font-and-cursor":
		"Variable Font And Cursor demo. Map pointer position to variable font axes.",
	"variable-font-cursor-proximity":
		"Variable Font Cursor Proximity demo. Change font weight as the pointer moves closer.",
	"variable-font-hover-by-letter":
		"Variable Font Hover By Letter demo. Shift the variable font axes of each hovered letter.",
	"variable-font-hover-by-random-letter":
		"Variable Font Hover By Random Letter demo. Animate variable font axes in a random letter order.",
	"letter-swap-ping-pong":
		"Letter Swap Ping Pong demo. Swap letters on hover and return them when the pointer leaves.",
	"random-letter-swap-ping-pong":
		"Random Letter Swap Ping Pong demo. Swap letters on hover, then rewind them in a shuffled order.",
};

export function getFancyOgImages(pathname: string, images: SEO["images"]): SEO["images"] {
	if (images?.some((image) => image.url !== collectionImageUrl)) return undefined;

	const slug = pathname.match(/^\/fancy\/([^/]+)$/)?.[1];
	const alt =
		slug && Object.hasOwn(componentImageAlt, slug) ? componentImageAlt[slug] : undefined;
	if (!alt) return undefined;

	return [
		{
			url: new URL("/og/fancy/" + slug + ".png", seo_config.url).href,
			width: 1200,
			height: 630,
			alt,
		},
	];
}

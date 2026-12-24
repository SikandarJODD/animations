import {
	homeShowcaseItems,
	type HomeShowcaseItem,
	type homeShowcaseTabs,
} from "./home-showcase-data.js";

export type ShowcaseBand = {
	columns: string;
	rows: string;
	areas: string;
	items: HomeShowcaseItem[];
};

type ShowcaseTab = (typeof homeShowcaseTabs)[number];
type BandRow = readonly [height: number, ...areas: string[]];

const itemsById = new Map(homeShowcaseItems.map((item) => [item.id, item]));

function band(columns: readonly number[], ...rows: BandRow[]): ShowcaseBand {
	const areaIds = new Set(rows.flatMap(([, ...areas]) => areas));

	return {
		columns: columns.map((width) => `minmax(0, ${width}fr)`).join(" "),
		rows: rows.map(([height]) => `${height}rem`).join(" "),
		areas: rows.map(([, ...areas]) => `"${areas.join(" ")}"`).join(" "),
		items: Array.from(areaIds, (id) => {
			const item = itemsById.get(id);
			if (!item) throw new Error(`Unknown homepage showcase item "${id}"`);
			return item;
		}),
	};
}

// Each band has its own column proportions and staggered dividers. Shared tracks
// keep its bottom edge flush without leaving gaps beneath the shorter previews.
export const homeShowcaseLayouts = {
	All: [
		band(
			[47, 53],
			[24, "orbiting-circles", "marquee-along-svg-path"],
			[5, "slide-up-text", "marquee-along-svg-path"],
			[20, "slide-up-text", "dia-text-reveal"]
		),
		band(
			[45, 55],
			[23, "gradient-wave-text", "circling-elements"],
			[7, "special-text", "circling-elements"],
			[16, "special-text", "signature"]
		),
		band(
			[36, 29, 35],
			[23, "perspective-book", "breathing-text", "breathing-text"],
			[19, "perspective-book", "animated-shiny-text", "media-between-text"]
		),
		band(
			[59, 41],
			[29, "text-along-path", "gooey-svg-filter"],
			[6, "glyph-matrix", "gooey-svg-filter"],
			[18, "glyph-matrix", "dock"]
		),
		band(
			[56, 44],
			[17, "logo-carousel", "tilt-card"],
			[7, "animated-beam", "tilt-card"],
			[22, "animated-beam", "flow"]
		),
		band([1], [30, "image-trail"]),
		band(
			[62, 38],
			[21, "words-stagger", "dither-shader"],
			[8, "pixel-trail", "dither-shader"],
			[18, "pixel-trail", "exploding-input"]
		),
		band(
			[44, 56],
			[22, "drag-elements", "magic-card"],
			[12, "drag-elements", "animated-gradient-svg"],
			[17, "animated-checkbox", "animated-gradient-svg"]
		),
	],
	Components: [
		band(
			[56, 44],
			[19, "logo-carousel", "perspective-book"],
			[24, "tilt-card", "perspective-book"]
		),
		band([54, 46], [23, "magic-card", "exploding-input"], [17, "dock", "animated-checkbox"]),
	],
	"Text Animations": [
		band(
			[52, 48],
			[23, "slide-up-text", "gradient-wave-text"],
			[4, "special-text", "gradient-wave-text"],
			[16, "special-text", "signature"]
		),
		band(
			[46, 54],
			[21, "dia-text-reveal", "text-along-path"],
			[8, "media-between-text", "text-along-path"],
			[15, "media-between-text", "animated-shiny-text"]
		),
		band([62, 38], [25, "words-stagger", "breathing-text"]),
	],
	"Special Effects": [
		band(
			[57, 43],
			[28, "pixel-trail", "gooey-svg-filter"],
			[7, "glyph-matrix", "gooey-svg-filter"],
			[20, "glyph-matrix", "flow"]
		),
		band([42, 58], [28, "dither-shader", "animated-gradient-svg"]),
	],
	"Motion & Interaction": [
		band(
			[47, 53],
			[24, "orbiting-circles", "marquee-along-svg-path"],
			[6, "circling-elements", "marquee-along-svg-path"],
			[25, "circling-elements", "animated-beam"]
		),
		band([63, 37], [33, "image-trail", "drag-elements"]),
	],
} satisfies Record<ShowcaseTab, ShowcaseBand[]>;

import type { HTMLAttributes } from "svelte/elements";
import type { DitherPattern } from "./dither-patterns.js";

type DitherSource =
	| {
			/**
			 * A built-in picture. `horizon`, `glow`, `aurora`, `waves` and `clouds`
			 * are light patterns that dither in `colors` over a clear background.
			 * The others are palette patterns with their own ground and colours.
			 * @default "horizon"
			 */
			pattern?: DitherPattern;
			src?: never;
			shader?: never;
	  }
	| {
			/**
			 * An image or video URL to dither. Bright areas get more dots. URLs
			 * that end in .mp4, .webm, .ogv, .mov or .m4v, and `data:video/` URLs,
			 * play as muted, looping video. Remote files must allow CORS.
			 */
			src: string;
			pattern?: never;
			shader?: never;
	  }
	| {
			/**
			 * GLSL that defines `float field(vec2 uv, float t)`. `uv` runs from 0
			 * to 1 across the element, from the bottom-left corner. `t` is the time
			 * in seconds times `speed`. Return the brightness from 0 to 1.
			 * See [Shader](#shader).
			 */
			shader: string;
			pattern?: never;
			src?: never;
	  };

export type DitherProps = Omit<HTMLAttributes<HTMLDivElement>, "children" | "color"> &
	DitherSource & {
		ref?: HTMLDivElement | null;
		/**
		 * One CSS colour, or colour stops from the dimmest dots to the brightest.
		 * `var(--primary)`, `currentColor` and `transparent` all work. One colour
		 * fades from 35% to full opacity. Palette patterns default to their own
		 * palette, and one colour there draws over a clear ground.
		 * @default "currentColor"
		 */
		colors?: string | readonly string[];
		/**
		 * The size of the Bayer matrix. Smaller matrices give coarser, more
		 * graphic banding.
		 * @default 8, or the size the pattern was drawn with
		 */
		matrix?: 2 | 4 | 8;
		/**
		 * The size of one dot in CSS pixels. Dots snap to whole device pixels.
		 * @default 1
		 */
		dotSize?: number;
		/**
		 * Brightness of the field. 0 shows only the pointer glow, if
		 * `interactive` is on. Above 1 fills more.
		 * @default 0.75
		 */
		intensity?: number;
		/**
		 * Animation speed multiplier. `0` holds a still frame.
		 * @default 1
		 */
		speed?: number;
		/**
		 * Frame rate cap. The dots read as a still texture, so 30 is plenty.
		 * @default 30
		 */
		fps?: number;
		/**
		 * Brighten the field around the mouse, the pen or a held finger.
		 * @default false
		 */
		interactive?: boolean;
	};

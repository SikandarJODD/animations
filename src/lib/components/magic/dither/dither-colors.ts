import type { PalettePattern } from "./dither-patterns.js";
import type { DitherProps } from "./types.js";

export type Rgba = [number, number, number, number];

export const MAX_STOPS = 8;
const FADES = [0.35, 0.75, 1];

/** The CSS colours to resolve, dim to bright. */
export function getColorStops(
	colors: DitherProps["colors"],
	palette: PalettePattern | null
): readonly string[] {
	const list = typeof colors === "string" ? [colors] : colors && [...colors];
	if (!palette) return list?.length ? list : ["currentColor"];
	if (!list?.length) return palette.palette;
	return list.length === 1 ? ["transparent", list[0]] : list;
}

let probeContext: CanvasRenderingContext2D | null = null;

/**
 * Resolves CSS colours (`var(--x)`, `currentColor`, `oklch()`) in the
 * context of `host`, then reads them back as straight RGBA through one
 * shared 1x1 canvas.
 */
function resolveColors(host: HTMLElement, values: readonly string[]): Rgba[] {
	probeContext ??= document
		.createElement("canvas")
		.getContext("2d", { willReadFrequently: true });
	const context = probeContext;
	const probe = document.createElement("span");
	probe.style.display = "none";
	host.appendChild(probe);
	const colors = values.map((value): Rgba => {
		probe.style.color = "";
		probe.style.color = value;
		if (!context) return [0.5, 0.5, 0.5, 1];
		context.clearRect(0, 0, 1, 1);
		context.fillStyle = "#808080";
		context.fillStyle = getComputedStyle(probe).color;
		context.fillRect(0, 0, 1, 1);
		const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
		return [r / 255, g / 255, b / 255, a / 255];
	});
	probe.remove();
	return colors;
}

/** Blends premultiplied stops evenly down or up to `count` colours. */
function resample(stops: Rgba[], count: number): Rgba[] {
	const last = stops.length - 1;
	return Array.from({ length: count }, (_, index): Rgba => {
		const at = (index / Math.max(count - 1, 1)) * last;
		const from = Math.floor(at);
		const low = stops[from];
		const high = stops[Math.min(from + 1, last)];
		const k = at - from;
		const mix = (channel: 0 | 1 | 2 | 3) => low[channel] + (high[channel] - low[channel]) * k;
		return [mix(0), mix(1), mix(2), mix(3)];
	});
}

/** Premultiplied colours, one per palette level or up to `MAX_STOPS`. */
export function resolveColorStops(
	host: HTMLElement,
	values: readonly string[],
	palette: PalettePattern | null
): Rgba[] {
	let colors = resolveColors(host, values);
	if (!palette && colors.length === 1) {
		const [r, g, b, a] = colors[0];
		colors = FADES.map((fade): Rgba => [r, g, b, a * fade]);
	}
	const premultiplied = colors.map(([r, g, b, a]): Rgba => [r * a, g * a, b * a, a]);
	const count = palette ? palette.palette.length : Math.min(premultiplied.length, MAX_STOPS);
	return resample(premultiplied, count);
}

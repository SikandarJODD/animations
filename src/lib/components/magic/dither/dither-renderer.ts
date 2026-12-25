import { MAX_STOPS, type Rgba } from "./dither-colors.js";
import type { Media } from "./dither-media.js";
import { PALETTE_INTENSITY, type Layer, type PalettePattern } from "./dither-patterns.js";
import { DITHER, LIGHT_MAIN, PALETTE_MAIN, fragment } from "./dither-shaders.js";
import {
	bindNoise,
	createTexture,
	fit,
	getDrawStatus,
	present,
	program,
	type Hub,
	type Target,
} from "./webgl-hub.js";
import type { DitherProps } from "./types.js";

// Light fields are rendered at a lower resolution before the bloom pass.
const FIELD_SCALE = 0.6;

const FIELD_UNIFORMS = [
	"uView",
	"uSize",
	"uAspect",
	"uDot",
	"uTime",
	"uPointer",
	"uPointerOn",
	"uMediaSize",
] as const;
const PALETTE_UNIFORMS = [...FIELD_UNIFORMS, "uGain", "uColours", "uPal", "uMatrix"] as const;
const DITHER_UNIFORMS = [
	"uView",
	"uSize",
	"uStops",
	"uCount",
	"uIntensity",
	"uPointer",
	"uPointerOn",
	"uMatrix",
] as const;

/** What one frame needs. The renderer reads it fresh on every draw. */
export type Frame = {
	/** Premultiplied colours, dim to bright. */
	stops: Rgba[];
	intensity: number;
	matrix: NonNullable<DitherProps["matrix"]>;
	time: number;
	/** x and y from 0 to 1 from the bottom-left corner, then 0 to 1 glow. */
	pointer: readonly [number, number, number];
};

/** `pending` means a shader is still compiling; draw again next frame. */
type DrawResult = ReturnType<typeof getDrawStatus> | "media-error";

type Renderer = {
	/** Sizes the dot grid (canvas pixels) and the field (CSS pixels). */
	resize: (dotsX: number, dotsY: number, cssX: number, cssY: number) => void;
	setMedia?: (media: Media | null) => void;
	draw: (frame: Frame) => DrawResult;
	dispose?: () => void;
};

/** Sets what every field can read. `view` is the render target in pixels. */
function setField(
	gl: WebGL2RenderingContext,
	loc: Record<string, WebGLUniformLocation | null>,
	view: number[],
	css: number[],
	dot: number,
	{ time, pointer }: Frame
) {
	gl.uniform2f(loc.uView, view[0], view[1]);
	gl.uniform2f(loc.uSize, css[0], css[1]);
	gl.uniform1f(loc.uAspect, css[0] / css[1]);
	gl.uniform1f(loc.uDot, dot);
	gl.uniform1f(loc.uTime, time);
	gl.uniform2f(loc.uPointer, pointer[0], pointer[1]);
	gl.uniform1f(loc.uPointerOn, pointer[2]);
}

/**
 * Light fields take two passes: the field renders small into a mipmapped
 * texture, then the dither pass reads it with a bloom from the blurred mip
 * levels and thresholds it into dots, one canvas pixel per dot.
 */
function createFieldRenderer(hub: Hub, target: Target, layer: Layer): Renderer {
	const { gl } = hub;
	const field = program(hub, layer.key, fragment(layer.field, LIGHT_MAIN), FIELD_UNIFORMS, {
		uMedia: 1,
		uNoise: 2,
	});
	const dither = program(hub, "dither", { text: DITHER }, DITHER_UNIFORMS, {
		uField: 0,
	});
	const programs = [field, dither];
	const fieldTexture = createTexture(gl, true);
	const mediaTexture = createTexture(gl, false);
	const framebuffer = gl.createFramebuffer();
	const stops = new Float32Array(MAX_STOPS * 4);
	let media: Media | null = null;
	// Images upload once; video uploads a new frame on every draw.
	let mediaStale = false;
	let view = [1, 1];
	let fieldView = [1, 1];
	let css = [1, 1];

	return {
		resize(dotsX, dotsY, cssX, cssY) {
			view = [dotsX, dotsY];
			css = [cssX, cssY];
			fieldView = [
				Math.min(hub.maxDots, Math.max(1, Math.round(cssX * FIELD_SCALE))),
				Math.min(hub.maxDots, Math.max(1, Math.round(cssY * FIELD_SCALE))),
			];
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, fieldTexture);
			gl.texImage2D(
				gl.TEXTURE_2D,
				0,
				gl.RGBA,
				fieldView[0],
				fieldView[1],
				0,
				gl.RGBA,
				gl.UNSIGNED_BYTE,
				null
			);
			gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
			gl.framebufferTexture2D(
				gl.FRAMEBUFFER,
				gl.COLOR_ATTACHMENT0,
				gl.TEXTURE_2D,
				fieldTexture,
				0
			);
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		},
		setMedia(next) {
			media = next;
			mediaStale = true;
		},
		draw(frame) {
			const ready = getDrawStatus(hub, programs);
			if (ready !== "ok") return ready;
			fit(hub, view[0], view[1]);

			gl.useProgram(field.program);
			const source = media;
			if (source) {
				const isVideo = source instanceof HTMLVideoElement;
				const width = isVideo ? source.videoWidth : source.naturalWidth;
				const height = isVideo ? source.videoHeight : source.naturalHeight;
				if (!width || !height) return "pending";
				gl.activeTexture(gl.TEXTURE1);
				gl.bindTexture(gl.TEXTURE_2D, mediaTexture);
				if (mediaStale || isVideo) {
					try {
						gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
					} catch (error) {
						if (error instanceof DOMException && error.name === "SecurityError")
							return "media-error";
						throw error;
					}
					mediaStale = false;
				}
				gl.uniform2f(field.loc.uMediaSize, width, height);
			}
			bindNoise(hub, 11);
			setField(gl, field.loc, fieldView, css, css[0] / view[0], frame);
			gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
			gl.viewport(0, 0, fieldView[0], fieldView[1]);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, fieldTexture);
			gl.generateMipmap(gl.TEXTURE_2D);

			for (const [index, colour] of frame.stops.entries()) {
				stops.set(colour, index * 4);
			}
			gl.useProgram(dither.program);
			gl.uniform2f(dither.loc.uView, view[0], view[1]);
			gl.uniform2f(dither.loc.uSize, css[0], css[1]);
			gl.uniform4fv(dither.loc.uStops, stops);
			gl.uniform1i(dither.loc.uCount, frame.stops.length);
			gl.uniform1f(dither.loc.uIntensity, frame.intensity);
			gl.uniform1i(dither.loc.uMatrix, frame.matrix);
			gl.uniform2f(dither.loc.uPointer, frame.pointer[0], frame.pointer[1]);
			gl.uniform1f(dither.loc.uPointerOn, frame.pointer[2]);
			gl.viewport(0, 0, view[0], view[1]);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
			present(hub, target, view[0], view[1]);
			return "ok";
		},
		dispose() {
			gl.deleteTexture(fieldTexture);
			gl.deleteTexture(mediaTexture);
			gl.deleteFramebuffer(framebuffer);
		},
	};
}

function createPaletteRenderer(
	hub: Hub,
	target: Target,
	layer: Layer,
	palette: PalettePattern
): Renderer {
	const { gl } = hub;
	const oneBit = palette.palette.length === 2 ? "#define ONE_BIT\n" : "";
	const entry = program(
		hub,
		layer.key,
		fragment(layer.field, PALETTE_MAIN, oneBit),
		PALETTE_UNIFORMS,
		{ uNoise: 2 }
	);
	const programs = [entry];
	const colours = new Float32Array(palette.palette.length * 4);
	let view = [1, 1];
	let css = [1, 1];

	return {
		resize(dotsX, dotsY, cssX, cssY) {
			view = [dotsX, dotsY];
			css = [cssX, cssY];
		},
		draw(frame) {
			const ready = getDrawStatus(hub, programs);
			if (ready !== "ok") return ready;
			fit(hub, view[0], view[1]);

			gl.useProgram(entry.program);
			bindNoise(hub, palette.seed ?? 11);
			for (const [index, colour] of frame.stops.entries()) {
				colours.set(colour, index * 4);
			}
			setField(gl, entry.loc, view, css, css[0] / view[0], frame);
			gl.uniform1f(entry.loc.uGain, frame.intensity / PALETTE_INTENSITY);
			gl.uniform1i(entry.loc.uColours, frame.stops.length);
			gl.uniform4fv(entry.loc.uPal, colours);
			gl.uniform1i(entry.loc.uMatrix, frame.matrix);
			gl.viewport(0, 0, view[0], view[1]);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
			present(hub, target, view[0], view[1]);
			return "ok";
		},
	};
}

export function createDitherRenderer(hub: Hub, target: Target, layer: Layer) {
	return layer.palette
		? createPaletteRenderer(hub, target, layer, layer.palette)
		: createFieldRenderer(hub, target, layer);
}

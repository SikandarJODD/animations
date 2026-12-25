import { MEDIA_FIELD } from "./dither-shaders.js";
import type { Seed } from "./webgl-hub.js";

export const DITHER_PATTERNS = [
	"horizon",
	"glow",
	"aurora",
	"waves",
	"clouds",
	"sunset",
	"planet",
	"moonrise",
	"orbit",
	"meridian",
	"eclipse",
	"ridgeline",
	"contour",
	"dunes",
	"corona",
	"orb",
	"veil",
] as const;

export type DitherPattern = (typeof DITHER_PATTERNS)[number];

/** Draws with a fixed set of colours and its own ground. */
export type PalettePattern = {
	field: string;
	/** From the ground to the brightest dots. Two colours draw one-bit. */
	palette: readonly string[];
	matrix: 2 | 4 | 8;
	/** The lattice that `fbmN` reads. */
	seed?: Seed;
};

/**
 * A light pattern dithers in `colors` over a clear background and blooms.
 * Every `field` is GLSL for `float field(vec2 uv, float t)`, the same
 * contract as the `shader` prop.
 */
type PatternSpec = { field: string } | PalettePattern;

const PATTERNS: Record<DitherPattern, PatternSpec> = {
	// A low sun on the bottom edge, with haze bands that drift up through it.
	horizon: {
		field: `
float field(vec2 uv, float t) {
  vec2 p = uv * uSize;
  vec2 size = uSize;
  float r = max(min(size.x * 0.42, size.y * 0.8), 90.0);
  vec2 d = (p - vec2(0.5 * size.x, -0.15 * r)) / vec2(1.25 * r, r);
  float wobble = fbm(vec2(atan(d.y, d.x) * 1.8, t * 0.04)) - 0.5;
  float rim = length(d) * (1.0 + 0.14 * wobble);
  float sun = exp(-3.4 * max(rim - 0.42, 0.0)) * 0.78;
  float h = p.y / r;
  float drift = (fbm(vec2(p.x / 320.0, t * 0.03)) - 0.5) * 2.4;
  float band = 0.5 + 0.5 * sin(log(1.0 + 7.0 * h) * 8.0 - t * 0.45 + drift);
  float haze = smoothstep(0.25, 0.95, band) * exp(-1.9 * h) * 0.5;
  float ground = exp(-p.y / 22.0) * 0.32;
  float sides = smoothstep(0.0, 0.2, uv.x) * smoothstep(1.0, 0.8, uv.x);
  return (sun * (1.0 + haze) + haze * 0.35 + ground) * sides * (1.0 + 0.04 * sin(t * 0.4));
}`,
	},
	// A soft orb in the middle that breathes and wanders a little.
	glow: {
		field: `
float field(vec2 uv, float t) {
  vec2 p = uv * uSize;
  vec2 c = 0.5 * uSize + vec2(sin(t * 0.21), cos(t * 0.17)) * 0.05 * uSize;
  float r = 0.5 * min(uSize.x, uSize.y);
  float d = length(p - c) / r;
  float n = fbm(p / 170.0 + vec2(t * 0.05, -t * 0.04));
  return exp(-1.7 * d * d) * (0.75 + 0.45 * n) + 0.12 * n * exp(-d);
}`,
	},
	// Curtains of light that hang from the top and sway.
	aurora: {
		field: `
float field(vec2 uv, float t) {
  vec2 p = uv * uSize;
  float sway = fbm(vec2(p.x / 600.0, t * 0.05));
  float d = uv.y - (0.45 + 0.35 * (sway - 0.5));
  float curtain = d > 0.0 ? exp(-d * 4.0) : exp(d * 22.0);
  float rays = fbm(vec2(p.x / 70.0 + sway * 6.0, p.y / 900.0 - t * 0.08));
  float shimmer = fbm(vec2(p.x / 40.0 - t * 0.05, 3.0));
  return curtain * (0.25 + 0.75 * smoothstep(0.3, 0.75, rays)) * (0.6 + 0.5 * shimmer);
}`,
	},
	// Slow diagonal swells, like dunes or contour lines.
	waves: {
		field: `
float field(vec2 uv, float t) {
  vec2 q = uv * uSize / 32.0;
  float warp = fbm(q * 0.09 + vec2(t * 0.035, t * 0.02));
  float s = 0.5 + 0.5 * sin(q.x * 0.9 + q.y * 0.6 + warp * 5.0 - t * 0.4);
  float crest = s * s * s * s;
  return crest * (0.5 + 0.5 * uv.y) + 0.12 * warp;
}`,
	},
	// Drifting clouds that fill the whole area evenly.
	clouds: {
		field: `
float field(vec2 uv, float t) {
  vec2 p = uv * uSize;
  float n = fbm(p / 210.0 + vec2(t * 0.03, t * 0.012));
  float m = fbm(p / 80.0 - vec2(t * 0.02, 0.0));
  return smoothstep(0.28, 0.78, n) * (0.7 + 0.5 * m);
}`,
	},
	// Sun disc with slatted gaps over a banded sky and a reflecting floor.
	sunset: {
		palette: ["#1d2021", "#3c3836", "#b16286", "#d65d0e", "#fabd2f"],
		matrix: 8,
		field: `
float field(vec2 uv, float t) {
  float rise = 4.0 * (0.5 - 0.5 * cos(6.2831853 * t / 90.0));
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uSize;
  float x = p.x, y = p.y, w = uSize.x, h = uSize.y;
  float hy = h * 0.80;
  float r = w * 0.30;
  float cx = w * 0.5;
  float cy = hy - r * (0.42 - 0.10 * rise);
  float sky = 2.95 * pow(ss(hy * 0.30, hy, y), 2.3);
  float d = length(vec2(x - cx, y - cy));
  sky += 0.6 * exp(-max(d - r, 0.0) / (r * 0.8)) * (y < hy ? 1.0 : 0.0);
  sky = min(sky, 2.9);
  float sun = 4.4 - 1.6 * ss(cy - r, cy + r * 0.6, y);
  float rel = (y - cy) / r;
  bool gap = false;
  float starts[5] = float[5](0.02, 0.14, 0.24, 0.32, 0.38);
  for (int i = 0; i < 5; i++) {
    gap = gap || (rel > starts[i] && rel < starts[i] + 0.025 + 0.012 * float(i));
  }
  bool inside = d < r && !gap && y < hy;
  float f = inside ? sun : ((d < r && gap) ? sky - 1.3 : sky);
  if (y < hy) return f / 4.0;
  float ground = 1.15 * (1.0 - ss(hy, hy + (h - hy) * 0.9, y));
  float down = (y - hy) / (h - hy);
  float ry = (y - hy) / 4.0;
  bool reflection = abs(x - cx) < r * (1.0 - down * 0.6)
    && sin(ry * 0.9 + pow(max(ry, 0.0), 1.3) * 0.12) > 0.55;
  if (reflection && y < hy + (h - hy) * 0.7) ground += 1.0;
  return ground / 4.0;
}`,
	},
	// A huge planet limb rising from the bottom edge with a halo.
	planet: {
		palette: ["#2e3440", "#3b4252", "#434c5e", "#5e81ac", "#88c0d0"],
		matrix: 8,
		field: `
float field(vec2 uv, float t) {
  float rise = 4.0 * (0.5 - 0.5 * cos(6.2831853 * t / 90.0));
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uSize;
  float x = p.x, y = p.y, w = uSize.x, h = uSize.y;
  float R = w * 1.25;
  float cx = w * 0.62;
  float cy = h + R * 0.72 - rise * h * 0.012;
  float d = length(vec2(x - cx, y - cy));
  float edge = d - R;
  float sky = 1.25 * pow(ss(h * 0.18, h, y), 2.4);
  sky += 1.9 * exp(-max(edge, 0.0) / (h * 0.10));
  float ang = atan(y - cy, x - cx);
  float light = 0.55 + 0.45 * cos(ang - (-1.5707963 - 0.35));
  float limb = 4.6 * exp(-max(-edge, 0.0) / (h * 0.018));
  float body = 0.1 + limb * light + 0.5 * ss(R * 0.96, R, d) * light;
  return (edge < 0.0 ? min(body, 4.6) : min(sky, 3.2)) / 4.0;
}`,
	},
	// A crescent over a sea with shimmering reflection dashes.
	moonrise: {
		palette: ["#16161d", "#223249", "#2d4f67", "#7e9cd8", "#dcd7ba"],
		matrix: 8,
		field: `
float field(vec2 uv, float t) {
  float drift = 3.0 * (0.5 - 0.5 * cos(6.2831853 * t / 90.0));
  float shimmer = t * 0.4 * 1.6;
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uSize;
  float x = p.x, y = p.y, w = uSize.x, h = uSize.y;
  float hy = h * 0.84;
  float r = w * 0.15;
  float cx = w * 0.58 + drift * r * 0.25;
  float cy = h * 0.52;
  float sky = 1.75 * pow(ss(h * 0.2, hy, y), 2.4);
  float d = length(vec2(x - cx, y - cy));
  sky = min(sky + 1.0 * exp(-max(d - r, 0.0) / (r * 1.5)), 2.5);
  bool shadow = length(vec2(x - (cx - r * 0.42), y - (cy - r * 0.22))) < r * 0.92;
  bool lit = d < r && !shadow;
  float f = lit ? 4.2 : (d < r ? min(sky, 1.2) + 0.25 : sky);
  if (y < hy) return f / 4.0;
  float depth = (y - hy) / (h - hy);
  float sea = 1.6 - 1.3 * ss(0.0, 0.85, depth);
  float width = r * (0.55 + depth * 0.6);
  float wob = sin(depth * 22.0 + shimmer);
  bool column = abs(x - cx) < width * (1.0 - 0.35 * wob * wob);
  bool dash = sin((y - hy) / 4.0 * 0.7 + shimmer + sin(x / 4.0 * 0.05) * 0.6) > 0.15;
  if (column && dash) sea += 1.6 * (1.0 - depth * 0.7);
  return sea / 4.0;
}`,
	},
	// A ring and halo that breathe.
	orbit: {
		palette: ["#2e3440", "#3b4252", "#88c0d0"],
		matrix: 4,
		field: `
float field(vec2 uv, float t) {
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uSize;
  float x = p.x, y = p.y, w = uSize.x, h = uSize.y;
  float cx = w * 0.5, cy = h * 0.98, s = w * 1.6;
  float r = w * 0.62 * (1.0 + 0.04 * sin(6.2831853 * t / 16.0));
  float d = length(vec2(x - cx, y - cy));
  float ring = exp(-pow((d - r) / (0.035 * s), 2.0));
  float halo = exp(-pow((d - r) / (0.22 * s), 2.0));
  float f = 0.9 * halo + 1.8 * ring;
  return f * (0.6 + 0.4 * ss(h * 0.55, h * 0.92, y)) / 2.0;
}`,
	},
	// Three diagonal bars swaying along their normal.
	meridian: {
		palette: ["#272e33", "#374145", "#a7c080"],
		matrix: 4,
		field: `
float field(vec2 uv, float t) {
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uSize;
  float x = p.x, y = p.y, w = uSize.x, h = uSize.y;
  float u = x * 0.866 + y * 0.5;
  float unit = w * 0.16;
  vec2 ref = vec2(w * 0.40, h * 0.86);
  float c0 = ref.x * 0.866 + ref.y * 0.5 + unit * 0.6 * sin(6.2831853 * t / 20.0);
  float f = 0.0;
  float amps[3] = float[3](1.0, 0.72, 0.46);
  for (int k = 0; k < 3; k++) {
    float c = c0 + float(k) * unit * 1.6;
    float e = abs(u - c);
    f = max(f, amps[k] * (1.0 - ss(unit * 0.42, unit * 0.52, e)));
  }
  return f * ss(h * 0.55, h * 1.02, y);
}`,
	},
	// A lit disc with a drifting shadow disc, so the crescent waxes and wanes.
	eclipse: {
		palette: ["#191724", "#26233a", "#c4a7e7", "#ebbcba"],
		matrix: 4,
		field: `
float field(vec2 uv, float t) {
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uSize;
  float x = p.x, y = p.y, w = uSize.x, h = uSize.y;
  float cx = w * 0.62, cy = h * 0.86, r = w * 0.36;
  float ox = r * (0.20 + 0.10 * sin(6.2831853 * t / 24.0));
  float oy = -r * 0.12;
  float d1 = length(vec2(x - cx, y - cy));
  float d2 = length(vec2(x - cx - ox, y - cy - oy));
  float disc = 1.0 - ss(r * 0.96, r * 1.04, d1);
  float shadow = ss(r * 0.80, r * 1.10, d2);
  float lit = disc * shadow;
  float grad = ss(cy + r, cy - r, y);
  float glow = exp(-pow(max(d1 - r, 0.0) / (r * 0.55), 2.0)) * (1.0 - disc);
  float f = lit * (1.6 + 1.4 * grad) + 0.9 * glow + disc * 0.6;
  return min(f, 1.0 + 2.0 * ss(h * 0.6, h * 0.75, y)) / 3.0;
}`,
	},
	// Four fbm ridges in parallax over a misty sky.
	ridgeline: {
		palette: ["#1e2326", "#272e33", "#2e383c", "#374145", "#4f585e", "#7a8478"],
		matrix: 4,
		seed: 11,
		field: `
vec4 ridgeShape(int i) {
  return i == 0 ? vec4(0.76, 0.06, 2.0, 3.4) : (i == 1 ? vec4(0.82, 0.055, 2.6, 2.6) : (i == 2 ? vec4(0.88, 0.05, 3.2, 1.9) : vec4(0.945, 0.04, 3.8, 1.2)));
}
float ridgeAt(float x, float k, int i) {
  vec4 L = ridgeShape(i);
  float fi = float(i);
  float drift = k * 0.02 * (fi + 1.0);
  float r = fbmN(vec2((x + drift) * L.z + 7.7 * fi, 3.1 * fi), 5, 0.55);
  return L.x - L.y * (r - 0.5) * 3.0;
}
float field(vec2 uv, float t) {
  float k = t * 0.1;
  float x = uv.x * uAspect, y = 1.0 - uv.y, W = uAspect;
  float horizon = 0.85;
  float above = max(horizon - y, 0.0);
  float cx = (x - W * 0.5) / max(W, 1.0);
  float glow = ss(0.25, 0.0, above + 0.25 * cx * cx);
  float v = 0.05 + 1.6 * pow(ss(horizon * 0.9, 0.0, above), 2.0) + 1.4 * pow(glow, 3.0);
  float px = 1.0 / uSize.y;
  for (int i = 0; i < 4; i++) {
    vec4 L = ridgeShape(i);
    float ridge = ridgeAt(x, k, i);
    float slope = abs(ridgeAt(x + px, k, i) - ridgeAt(x - px, k, i)) * 0.5;
    float depth = y - ridge;
    float val = L.w - 0.9 * ss(0.0, 0.22, depth);
    bool rim = depth >= 0.0 && depth < 4.0 * max(px, slope * 1.1);
    if (rim) val = 4.6 - 0.9 * float(i);
    if (depth >= 0.0) v = val;
  }
  return v / 5.0;
}`,
	},
	// Terraced fbm elevation with rim lines that creep uphill.
	contour: {
		palette: ["#2e3440", "#3b4252", "#434c5e", "#4c566a", "#5e81ac", "#88c0d0"],
		matrix: 2,
		seed: 5,
		field: `
float level(vec2 q, float k) {
  float sc = 0.9;
  float wx = fbmN(vec2(q.x * sc + 4.0, q.y * sc), 3, 0.5);
  float wy = fbmN(vec2(q.x * sc, q.y * sc + 9.0), 3, 0.5);
  float e = fbmN(vec2(q.x * 1.1 * sc + wx * 0.8, q.y * 1.1 * sc + wy * 0.8), 4, 0.4);
  e = ss(0.36, 0.80, e);
  e *= 0.15 + 0.85 * ss(0.30, 0.95, q.y);
  return e * 10.0 + k * 0.25;
}
float field(vec2 uv, float t) {
  float k = t * 0.25;
  vec2 q = vec2(uv.x * uAspect, 1.0 - uv.y);
  float px = 1.0 / uSize.y;
  float lv = level(q, k);
  float terrace = floor(lv);
  float frac = lv - terrace;
  float tl = clamp(terrace / 10.0, 0.0, 1.0);
  float base = floor(tl * 22.0) / 4.0;
  float gx = (level(q + vec2(px, 0.0), k) - level(q - vec2(px, 0.0), k)) * 0.5;
  float gy = (level(q + vec2(0.0, px), k) - level(q - vec2(0.0, px), k)) * 0.5;
  float g = length(vec2(gx, gy));
  bool edge = frac < clamp(g * 2.0, 0.02, 0.5);
  if (edge && terrace >= 1.0) base += 1.0;
  return base / 5.0;
}`,
	},
	// Warped crests travelling along the wind inside a fixed light mask.
	dunes: {
		palette: ["#191724", "#1f1d2e", "#26233a", "#403d52", "#6e6a86", "#c4a7e7"],
		matrix: 4,
		seed: 23,
		field: `
float field(vec2 uv, float t) {
  float k = t * 0.15;
  float x = uv.x * uAspect, y = 1.0 - uv.y;
  float u = x * cos(1.18) + y * sin(1.18);
  float warp = fbmN(vec2(x * 0.8, y * 0.8 + 2.0), 4, 0.5) * 2.4;
  float wave = (u + warp * 0.45) * 7.0 + k * 0.35;
  float f = wave - floor(wave);
  float lit = ss(0.0, 0.78, f) * ss(1.0, 0.80, f);
  float crest = ss(0.6, 0.80, f) * ss(0.86, 0.80, f);
  float amp = ss(0.32, 0.72, fbmN(vec2(x * 0.7 + 30.0, y * 0.7), 3, 0.5));
  amp = (0.35 + 0.65 * amp) * pow(ss(0.18, 1.0, y), 1.5) * 2.0;
  return (0.15 + amp * (2.6 * lit + 2.2 * crest)) / 5.0;
}`,
	},
	// One-bit corona around a dark disc, the falloff breathing.
	corona: {
		palette: ["#2e3440", "#88c0d0"],
		matrix: 8,
		field: `
float field(vec2 uv, float t) {
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uSize;
  float W = uSize.x, H = uSize.y;
  float cx = W * 0.50, cy = H * 0.79, R = W * 0.36;
  float wd = R * 0.38 * (1.0 + 0.18 * sin(6.2831853 * t / 20.0));
  float d = length(p - vec2(cx, cy)) - R;
  float corona = d > 0.0 ? exp(-d / wd) : 0.0;
  float rim = d <= 0.0 ? exp(d / (R * 0.035)) * 0.9 : 0.0;
  float f = (0.92 * corona + rim) * ss(H * 0.30, H * 0.85, p.y);
  return clamp((clamp(f, 0.0, 1.0) - 0.035) / 0.965, 0.0, 1.0);
}`,
	},
	// A sphere lit by a source that orbits slowly.
	orb: {
		palette: ["#282828", "#d79921"],
		matrix: 8,
		field: `
float field(vec2 uv, float t) {
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uSize;
  float W = uSize.x, H = uSize.y;
  float cx = W * 0.66, cy = H * 0.82, R = W * 0.52;
  float a = 6.2831853 * t / 30.0;
  vec3 L = normalize(vec3(-0.55 + 0.25 * cos(a), -0.55 + 0.20 * sin(a), 0.62));
  float dx = (p.x - cx) / R, dy = (p.y - cy) / R;
  float r2 = dx * dx + dy * dy;
  if (r2 >= 1.0) return 0.0;
  float nz = sqrt(clamp(1.0 - r2, 0.0, 1.0));
  float lam = clamp(dx * L.x + dy * L.y + nz * L.z, 0.0, 1.0);
  float f = 0.04 + 0.96 * pow(lam, 1.6);
  float back = clamp(-(dx * L.x + dy * L.y) / sqrt(r2 + 1e-9), 0.0, 1.0);
  float rim = exp(-(1.0 - sqrt(r2)) / 0.05) * back * 0.75;
  f = max(f, rim);
  return clamp((clamp(f, 0.0, 1.0) - 0.035) / 0.965, 0.0, 1.0);
}`,
	},
	// Diagonal light shafts sliding at different rates.
	veil: {
		palette: ["#191724", "#c4a7e7"],
		matrix: 8,
		field: `
float field(vec2 uv, float t) {
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uSize;
  float W = uSize.x, H = uSize.y;
  float ang = radians(-70.0);
  float S = max(W, H);
  float along = (p.x * cos(ang) + p.y * sin(ang)) / S;
  vec4 beams[4] = vec4[4](vec4(0.07, 0.045, 0.40, 1.0), vec4(-0.13, 0.090, 0.30, -1.0), vec4(-0.30, 0.035, 0.60, 2.0), vec4(-0.40, 0.070, 0.30, -1.0));
  float acc = 1.0;
  for (int i = 0; i < 4; i++) {
    vec4 b = beams[i];
    float cc = b.x - 0.5 + 0.03 * b.w * sin(6.2831853 * t / 25.0);
    acc *= 1.0 - b.z * exp(-pow((along - cc) / b.y, 2.0));
  }
  float f = 1.0 - acc;
  f *= 0.35 + 0.65 * ss(-0.1, 1.0, p.y / H);
  f *= ss(H * 0.25, H * 0.8, p.y);
  return clamp((clamp(f, 0.0, 1.0) - 0.035) / 0.965, 0.0, 1.0);
}`,
	},
};

/** What the effect draws, resolved once from `pattern`, `src` or `shader`. */
export type Layer = {
	/** The program cache key. */
	key: string;
	/** GLSL that defines `float field(vec2 uv, float t)`. */
	field: string;
	/** The clock reading of the first frame, in seconds. */
	start: number;
	palette: PalettePattern | null;
	media: string | null;
};

export const PALETTE_INTENSITY = 0.75;
// Start partway through the pattern so the initial frame has some shape.
const LIGHT_START = 10;
const PALETTE_START = 6;

export function resolveLayer(
	pattern: DitherPattern,
	src: string | undefined,
	shader: string | undefined
): Layer {
	if (src) {
		return {
			key: "field:media",
			field: MEDIA_FIELD,
			start: 0,
			palette: null,
			media: src,
		};
	}
	// The source itself is the key, so each unique shader compiles once.
	if (shader) {
		return {
			key: `field:shader:${shader}`,
			field: shader,
			start: 0,
			palette: null,
			media: null,
		};
	}
	const spec = PATTERNS[pattern];
	if ("palette" in spec) {
		return {
			key: `palette:${pattern}`,
			field: spec.field,
			start: PALETTE_START,
			palette: spec,
			media: null,
		};
	}
	return {
		key: `field:${pattern}`,
		field: spec.field,
		start: LIGHT_START,
		palette: null,
		media: null,
	};
}

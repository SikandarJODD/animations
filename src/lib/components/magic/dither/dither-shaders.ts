export const VERTEX = `#version 300 es
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

// The threshold of a 2x2, 4x4 or 8x8 Bayer matrix, built from the 2x2 matrix
// [0 2; 3 1]. The lowest bit of the cell position carries the largest weight.
const BAYER = `
uniform int uMatrix;

float bayer(vec2 cell) {
  vec2 c = floor(cell);
  float sum = 0.0;
  float cells = float(uMatrix * uMatrix);
  float weight = cells * 0.25;
  int levels = uMatrix == 8 ? 3 : (uMatrix == 4 ? 2 : 1);
  for (int i = 0; i < 3; i++) {
    if (i >= levels) break;
    vec2 b = mod(c, 2.0);
    sum += weight * mod(2.0 * b.x + 3.0 * b.y, 4.0);
    c = floor(c * 0.5);
    weight *= 0.25;
  }
  return (sum + 0.5) / cells;
}
`;

// Everything a field can read. `uView` is the render target in pixels.
const FIELD_HEAD = `precision highp float;
precision highp sampler2D;
uniform vec2 uView;
uniform vec2 uSize;
uniform float uAspect;
uniform float uDot;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPointerOn;
uniform sampler2D uNoise;
out vec4 outColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    sum += amp * noise(p);
    p = turn * p * 2.0 + 11.7;
    amp *= 0.5;
  }
  return sum;
}

float ss(float a, float b, float x) {
  float t = clamp((x - a) / (b - a), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

// Value noise over a 256 x 256 lattice read from a texture.
float hv(ivec2 p) { return texelFetch(uNoise, ivec2(p.x & 255, p.y & 255), 0).r; }
float v2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 s = f * f * (3.0 - 2.0 * f);
  ivec2 ii = ivec2(i);
  float a = hv(ii);
  float b = hv(ii + ivec2(1, 0));
  float c = hv(ii + ivec2(0, 1));
  float d = hv(ii + ivec2(1, 1));
  return (a + (b - a) * s.x) * (1.0 - s.y) + (c + (d - c) * s.x) * s.y;
}
float fbmN(vec2 p, int octaves, float gain) {
  float total = 0.0;
  float amp = 1.0;
  float norm = 0.0;
  float f = 1.0;
  for (int o = 0; o < 5; o++) {
    if (o >= octaves) break;
    float fo = float(o);
    total += amp * v2(vec2(p.x * f + 17.3 * fo, p.y * f - 9.1 * fo));
    norm += amp;
    amp *= gain;
    f *= 2.03;
  }
  return total / norm;
}
`;

export const LIGHT_MAIN = `
void main() {
  float v = field(gl_FragCoord.xy / uView, uTime);
  outColor = vec4(clamp(v, 0.0, 1.0), 0.0, 0.0, 1.0);
}`;

// One pass: evaluate the field, add the threshold, pick a palette colour.
export const PALETTE_MAIN = `
uniform float uGain;
uniform int uColours;
uniform vec4 uPal[6];
${BAYER}
void main() {
  vec2 uv = gl_FragCoord.xy / uView;
  float f = clamp(field(uv, uTime), 0.0, 1.0) * float(uColours - 1) * uGain;
  vec2 away = (uv - uPointer) * uSize;
  float glow = uPointerOn * exp(-dot(away, away) / 28000.0);
  float threshold = bayer(vec2(floor(gl_FragCoord.x), uView.y - 1.0 - floor(gl_FragCoord.y)));
#ifdef ONE_BIT
  f += glow * 0.55;
  int idx = f > threshold ? 1 : 0;
#else
  f += glow * 1.4;
  int idx = int(clamp(floor(f + threshold), 0.0, float(uColours - 1)));
#endif
  outColor = uPal[idx];
}`;

// Image and video: luminance under a cover fit, so bright areas get more dots.
export const MEDIA_FIELD = `
uniform sampler2D uMedia;
uniform vec2 uMediaSize;

float field(vec2 uv, float t) {
  float scale = max(uSize.x / uMediaSize.x, uSize.y / uMediaSize.y);
  vec2 q = (uv - 0.5) * uSize / (uMediaSize * scale) + 0.5;
  vec4 c = texture(uMedia, vec2(q.x, 1.0 - q.y));
  return dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
}`;

export const DITHER = `#version 300 es
precision highp float;
uniform sampler2D uField;
uniform vec2 uView;
uniform vec2 uSize;
uniform vec4 uStops[8];
uniform int uCount;
uniform float uIntensity;
uniform vec2 uPointer;
uniform float uPointerOn;
out vec4 outColor;
${BAYER}
void main() {
  vec2 uv = gl_FragCoord.xy / uView;
  float base = texture(uField, uv).r;
  float halo = textureLod(uField, uv, 1.0).r * 0.45
    + textureLod(uField, uv, 2.2).r * 0.35
    + textureLod(uField, uv, 3.4).r * 0.2;
  float v = base + 0.55 * halo;
  float over = max(v - 0.85, 0.0);
  v = min(v, 0.85) + over / (1.0 + 4.0 * over);
  v = clamp(v * uIntensity, 0.0, 1.0);
  // The pointer glow comes after intensity, so it shows on quiet fields too.
  vec2 away = (uv - uPointer) * uSize;
  v = min(v + uPointerOn * exp(-dot(away, away) / 28000.0) * (0.35 + 0.5 * v), 1.0);
  // Drop the faintest light, so empty areas stay empty instead of showing
  // a sparse, even grid.
  v = max(v - 0.02, 0.0) / 0.98;
  float on = step(bayer(gl_FragCoord.xy), v);
  float at = v * float(uCount - 1);
  int i = int(min(floor(at), float(uCount - 2)));
  outColor = mix(uStops[i], uStops[i + 1], at - float(i)) * on;
}`;

/** The field source, and how many lines come before it in the program. */
export type FieldSource = { source: string; offset: number };

export type Fragment = { text: string; field?: FieldSource };

export function fragment(field: string, main: string, define = ""): Fragment {
	const head = `#version 300 es\n${define}${FIELD_HEAD}`;
	return {
		text: `${head}${field}\n${main}`,
		field: { source: field, offset: head.split("\n").length - 1 },
	};
}

import { VERTEX, type FieldSource, type Fragment } from "./dither-shaders.js";

const MAX_DOTS = 4096;
const HUB_GRACE_MS = 2000;
const COMPLETION_STATUS = 0x91_b1;
const ERROR_LINE = /^ERROR: \d+:(\d+): (.*)$/;

/**
 * The 256 lattice permutation bytes, then 256 lattice values (0 to 255), that
 * drive `fbmN`, as base64.
 */
const NOISE = {
	11: "goQ2w/RYi3UkakR4a9LzHhmb912vxHS0W8EmReyg1FPw6dEzPty6eq3tRhhsn5wwJQ/HqYkhpH00Uk9wl74rzSCrAR0NShE5ecAvCJPW+xLMFLxQP0cDgKLq+oZ/ss+ot2XLI7U8hZhk/arnWusiF5UVYQm45tAWkqcGYDoM2Zot2qVmSeHJj6Yn/4H1ux9yoe5uSP6s43v4OPEOQG/vvSlpxQteTQdV5N2DSxqjrsYEnXOH/OhxHAUsX9hBMc62bZHIji5DuT3lyvZXiLOWCjJCjOAbKmgA8mKemQK/wlHX4n4odxNj1ds7VpBcsUxZlHY3NflU342w0958imcQTsii5sFMpFe/YiffsL6PyHKQEI7QtM1/4RzfXxeedG3ZI51qh38ig9wsAxF1+Av9iR9rNbaKSUHdw29nvPgUKVyBEg44Yr2cBwtz3+ld4u1ovl0nkxapzulyHube95esXy9KuFOwgHL3Knwp731VK5dmIAhklYTm6O/MeoZlZgvMPwd3t29dqCoDl4fdasgFB5k6ESFgVpDiXS+TAWJRYw2Nn7/0WqdxN+O+8NHqIQQzaa9wg8ISrQw/uK5nS9NGCD8Fzx/4Nk6VT2EbYwY56EhFreFLYLbKnS4uwbTlx2si47GTrmJYk3u179hjX+xlzBhzhM7gJ52gJ9WN9TCGUqQ=",
	5: "rE8+VuhkVChfFxEVsyKSA2+kmmc5PZ3r9roEobFdGv1CegfFasZyWFqTFpErL+RXLhQMUTx9oOBg86OAlhvS/KdJXu+5Y7xGTf7/HcmE3sPljh47nIhwMSwnRPHRJgE2Zcr5IOJmHxk1YjffAm4F2NNBE2F3qnE6m+oAr3X3i/toKtvaCa7BtqtLe1ui1UCYnykQid1SzMuyGIby3M+38EyN7EXImdSmnhxzg2wLUIwjDZU45nlpqePXsILHBhK7lHTW6Vm4XErC4Yf0zb4kSC34R+eXMw+K+jRrfq1T0A542SFDML8IvU5tf1WBkKW0tc4yxIWPCu18dj/AJfXuqD/cKrBAETGtgIx0Rn3rM7tAMVMY710tAA83a5n64z6c6xraZcdSoIEbwtJ7Y/Jf4GtfXA9HOxCKcQYo6iJf8h1pzAUR7a5Dej/k8hKGL2e9tjBVbGOuyVZxEV7xgI6bkc1CUeJ/9SPIeXnhIYNAV9BmyAP/9K0ypzFfCRIoLtY+0gIPEO7QBO46Q5U0+V2Skki7/ZgVzqp9p0NNgxGWL0Hllj6y/uXMVZWVF7GFhbwUNvxMQRJQjwpKQSfK9elwEVmGYbq95Xg96OEgNqjR9QUwbIzGjoQ9ppXxMCBaU3QstNIC6BdOfGw3utY6KoQm8NnVaclkdRsKqzH0kJPkTAM=",
	23: "Cuf5FSbQduNd7C30tQF7pbrksFfx0+08nlsq/SmGJGXrbIq/1mjOrWdpRtR/rJIjZvrFmHDoWT0nAr5Dp2D8wa8sl/9VEVq3R+G9/sL4ekm4SFz3UvbgEowPGNziS3Qbh8oDjRcWOdiIw1NKoICxnz9EnDIHlY9rHhkFtscumTe00mTbc6b7MwCBs6vPnXKL119eIY5iVhzR80JMTc2Jy6MUKHyb3dqoaqKQqQmCVFHlcZMabaQIWFD1b6odfmGuMeY7Yw1OdZqWMKG5xsw6331PEAZ3JYVAg8gMlNlB7tW7wMlued41DiITBCsLPjhFxPIfeDbq77KE6fC8IJEvNCpgjfhG28hekwf6fifK3rz7R41wo0iud2KyRVT+Y1b27+sZzTal2r4PmCzTOjVbjeYu1mv9ojiCvdR3YLwatGWxFkBKTvfaFpPyzw29x+aUby+YR0mHE3xAdjC+3LHk4pbAJI73vvdQJhAFl7Qs80g8tAd3q487zo2SY/kPQbZOwL5p17Gsi5Hr1D/jm3mJi3v1wBtIXvqPoPTTPEGZgQSK8K4jsy34i+PF94R+EKw9Q5apIIgCCpGzbKDViuJ50aWhfcmi3NiqXPGeRtM6A+M+W3obgGEKXK3sm/WdZJ+f0HrON05uQk5Zwng7Fdy0rhUHUgg1+XK/6H7Gl3TIMT8=",
} as const;

export type Seed = keyof typeof NOISE;

/**
 * Where a field shows its dots. Alone on the page, a field shows the hub
 * canvas itself and `ctx` is null. Otherwise it owns a 2D canvas and copies
 * its rectangle into it.
 */
export type Target = {
	canvas: HTMLCanvasElement;
	ctx: CanvasRenderingContext2D | null;
};

type ProgramEntry = {
	program: WebGLProgram | null;
	/** Kept until the link resolves, so a failure can read their logs. */
	shaders: WebGLShader[];
	state: "pending" | "ready" | "failed";
	uniforms: readonly string[];
	/** Sampler uniform name to texture unit. */
	samplers: Record<string, number>;
	loc: Record<string, WebGLUniformLocation | null>;
	field?: FieldSource;
};

/**
 * One WebGL2 context shared by every field on the page. Browsers cap live
 * contexts at about 16, and each new one recompiles every shader. The hub
 * draws into its own canvas. A field that has the hub to itself shows that
 * canvas directly. Once a second field arrives, each field copies its
 * rectangle out into a plain 2D canvas, so any number of fields cost one
 * context and compile each program once.
 */
export type Member = {
	/** Moves the field from the hub canvas to its own 2D copy. */
	detach: () => void;
	/** Moves the field from its 2D copy back onto the hub canvas. */
	attach: () => void;
};

export type Hub = {
	canvas: HTMLCanvasElement;
	gl: WebGL2RenderingContext;
	parallel: boolean;
	maxDots: number;
	programs: Map<string, ProgramEntry>;
	noise: Map<number, WebGLTexture | null>;
	refs: number;
	timer: number;
	/** Every field using the hub, whether it shows the hub canvas or a copy. */
	members: Set<Member>;
	/** The member that shows the hub canvas itself, if any. */
	owner: Member | null;
	listeners: Set<(event: "lost" | "restored") => void>;
	destroy: () => void;
};

let shared: Hub | null = null;

function createHub(): Hub | null {
	const canvas = document.createElement("canvas");
	canvas.width = 1;
	canvas.height = 1;
	const gl = canvas.getContext("webgl2", {
		alpha: true,
		premultipliedAlpha: true,
		antialias: false,
		depth: false,
		stencil: false,
		powerPreference: "low-power",
	});
	if (!gl) return null;
	const listeners = new Set<(event: "lost" | "restored") => void>();
	const onLost = (event: Event) => {
		event.preventDefault();
		// The next field to mount gets a fresh context.
		if (shared === hub) shared = null;
		for (const listener of listeners) listener("lost");
	};
	const onRestored = () => {
		for (const listener of listeners) listener("restored");
	};
	canvas.addEventListener("webglcontextlost", onLost);
	canvas.addEventListener("webglcontextrestored", onRestored);
	const hub: Hub = {
		canvas,
		gl,
		parallel: Boolean(gl.getExtension("KHR_parallel_shader_compile")),
		maxDots: Math.min(MAX_DOTS, gl.getParameter(gl.MAX_TEXTURE_SIZE)),
		programs: new Map(),
		noise: new Map(),
		refs: 0,
		timer: 0,
		members: new Set(),
		owner: null,
		listeners,
		destroy() {
			if (shared === hub) shared = null;
			canvas.removeEventListener("webglcontextlost", onLost);
			canvas.removeEventListener("webglcontextrestored", onRestored);
			for (const entry of hub.programs.values()) {
				for (const shader of entry.shaders) gl.deleteShader(shader);
				gl.deleteProgram(entry.program);
			}
			for (const texture of hub.noise.values()) gl.deleteTexture(texture);
			gl.getExtension("WEBGL_lose_context")?.loseContext();
		},
	};
	return hub;
}

export function acquireHub() {
	shared ??= createHub();
	if (!shared) return null;
	window.clearTimeout(shared.timer);
	shared.refs += 1;
	// The hub canvas is about to be shared, so its owner steps back to a copy.
	shared.owner?.detach();
	return shared;
}

/**
 * Keeps the context for a moment, so a remount or a fast scroll reuses it.
 * The last field left gets the hub canvas back.
 */
export function releaseHub(hub: Hub, member: Member | null) {
	if (member) hub.members.delete(member);
	hub.refs -= 1;
	if (hub.refs === 1) {
		for (const last of hub.members) last.attach();
	}
	if (hub.refs > 0) return;
	hub.timer = window.setTimeout(() => {
		if (hub.refs <= 0) hub.destroy();
	}, HUB_GRACE_MS);
}

/** Starts a program once per key. It links in the background where it can. */
export function program(
	hub: Hub,
	key: string,
	{ text, field }: Fragment,
	uniforms: readonly string[],
	samplers: Record<string, number>
) {
	const cached = hub.programs.get(key);
	if (cached) return cached;
	const { gl } = hub;
	const entry: ProgramEntry = {
		program: gl.createProgram(),
		shaders: [],
		state: "pending",
		uniforms,
		samplers,
		loc: {},
		field,
	};
	hub.programs.set(key, entry);
	if (!entry.program) {
		entry.state = "failed";
		return entry;
	}
	for (const [type, source] of [
		[gl.VERTEX_SHADER, VERTEX],
		[gl.FRAGMENT_SHADER, text],
	] as const) {
		const shader = gl.createShader(type);
		if (!shader) {
			for (const attached of entry.shaders) gl.deleteShader(attached);
			entry.shaders = [];
			gl.deleteProgram(entry.program);
			entry.program = null;
			entry.state = "failed";
			return entry;
		}
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(entry.program, shader);
		entry.shaders.push(shader);
	}
	gl.linkProgram(entry.program);
	return entry;
}

/** Logs each compile error against the line of the field source it is on. */
function reportError(log: string, field: FieldSource | undefined) {
	const lines = field?.source.split("\n") ?? [];
	const messages = log
		.trim()
		.split("\n")
		.map((entry) => {
			const match = ERROR_LINE.exec(entry.trim());
			const line = match && field ? Number(match[1]) - field.offset : 0;
			const code = lines[line - 1];
			if (!match || code === undefined) return entry;
			return `line ${line}: ${match[2]}\n    ${code.trim()}`;
		});
	console.error(`Dither: the shader did not compile.\n${messages.join("\n")}`);
}

/** Finishes the link once the driver is done, then reads the uniforms. */
function poll(hub: Hub, entry: ProgramEntry) {
	const { gl, parallel } = hub;
	const { program: linked } = entry;
	if (entry.state !== "pending" || !linked) return entry.state;
	if (parallel && !gl.getProgramParameter(linked, COMPLETION_STATUS)) {
		return "pending";
	}
	const linkedOk = Boolean(gl.getProgramParameter(linked, gl.LINK_STATUS));
	if (!linkedOk) {
		const log = entry.shaders
			.map((shader) => gl.getShaderInfoLog(shader) ?? "")
			.join("\n")
			.trim();
		reportError(log || (gl.getProgramInfoLog(linked) ?? ""), entry.field);
	}
	for (const shader of entry.shaders) gl.deleteShader(shader);
	entry.shaders = [];
	if (!linkedOk) {
		gl.deleteProgram(linked);
		entry.program = null;
		entry.state = "failed";
		return "failed";
	}
	for (const name of entry.uniforms) {
		entry.loc[name] = gl.getUniformLocation(linked, name);
	}
	gl.useProgram(linked);
	for (const [name, unit] of Object.entries(entry.samplers)) {
		gl.uniform1i(gl.getUniformLocation(linked, name), unit);
	}
	entry.state = "ready";
	return "ready";
}

export function getDrawStatus(
	hub: Hub,
	entries: readonly ProgramEntry[]
): "ok" | "pending" | "failed" {
	const states = entries.map((entry) => poll(hub, entry));
	if (states.includes("failed")) return "failed";
	return states.includes("pending") ? "pending" : "ok";
}

export function createTexture(gl: WebGL2RenderingContext, mipmaps: boolean) {
	const texture = gl.createTexture();
	gl.bindTexture(gl.TEXTURE_2D, texture);
	const min = mipmaps ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR;
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
	return texture;
}

/**
 * Binds the lattice behind `fbmN` to unit 2: texel (ix, iy) holds
 * vals[(perm[ix] + iy) & 255]. Built once per seed and shared by all fields.
 */
export function bindNoise(hub: Hub, seed: Seed) {
	const { gl } = hub;
	gl.activeTexture(gl.TEXTURE2);
	const cached = hub.noise.get(seed);
	if (cached) {
		gl.bindTexture(gl.TEXTURE_2D, cached);
		return;
	}
	const bytes = Uint8Array.from(atob(NOISE[seed]), (char) => char.charCodeAt(0));
	const table = new Uint8Array(256 * 256);
	for (let iy = 0; iy < 256; iy += 1) {
		for (let ix = 0; ix < 256; ix += 1) {
			table[iy * 256 + ix] = bytes[256 + ((bytes[ix] + iy) % 256)];
		}
	}
	const texture = createTexture(gl, false);
	gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
	gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 256, 256, 0, gl.RED, gl.UNSIGNED_BYTE, table);
	hub.noise.set(seed, texture);
}

/** Makes room in the hub canvas. It only grows, so fields never fight over it. */
export function fit(hub: Hub, dotsX: number, dotsY: number) {
	const { canvas, maxDots } = hub;
	if (canvas.width < dotsX) {
		canvas.width = Math.min(Math.ceil(dotsX / 256) * 256, maxDots);
	}
	if (canvas.height < dotsY) {
		canvas.height = Math.min(Math.ceil(dotsY / 256) * 256, maxDots);
	}
}

/**
 * Copies the finished rectangle, which GL draws from the bottom-left. A field
 * that shows the hub canvas has nothing to copy.
 */
export function present(hub: Hub, { ctx }: Target, dotsX: number, dotsY: number) {
	if (!ctx) return;
	ctx.globalCompositeOperation = "copy";
	ctx.drawImage(hub.canvas, 0, hub.canvas.height - dotsY, dotsX, dotsY, 0, 0, dotsX, dotsY);
}

export const hubTarget = (hub: Hub): Target => ({ canvas: hub.canvas, ctx: null });

export function copyTarget(): Target | null {
	const canvas = document.createElement("canvas");
	const ctx = canvas.getContext("2d");
	return ctx ? { canvas, ctx } : null;
}

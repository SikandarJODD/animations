import SVGPathCommander from "svg-path-commander";

type Alignment = `x${"Min" | "Mid" | "Max"}Y${"Min" | "Mid" | "Max"}`;
export type PreserveAspectRatio = "none" | Alignment | `${Alignment} ${"meet" | "slice"}`;

interface Viewport {
	width: number;
	height: number;
}

/*
 *     SVG viewBox               Rendered viewport
 *    +-----------+            +---------------------+
 *    |   path    |   scale    |     +---------+     |
 *    +-----------+   ----->   |     |  path   |     |  xMidYMid meet
 *                             |     +---------+     |
 *                             +---------------------+
 *
 * Apply the same scale and offset to the HTML items so they follow the SVG line.
 */
export function getPathLayout(
	path: string,
	viewBox: string,
	preserveAspectRatio: PreserveAspectRatio,
	viewport: Viewport | undefined,
	responsive: boolean
) {
	const [minX, minY, width, height] = viewBox
		.trim()
		.split(/[\s,]+/)
		.map(Number);
	if (!viewport?.width || !viewport.height || !(width > 0 && height > 0)) {
		return { path, transform: undefined };
	}

	const [align, fit] = preserveAspectRatio.split(" ");
	const scaleX = viewport.width / width;
	const scaleY = viewport.height / height;
	const fitScale = fit === "slice" ? Math.max(scaleX, scaleY) : Math.min(scaleX, scaleY);
	const sx = align === "none" ? scaleX : fitScale;
	const sy = align === "none" ? scaleY : fitScale;
	const remainingX = viewport.width - width * sx;
	const remainingY = viewport.height - height * sy;
	const x = alignOffset(align.slice(1, 4), remainingX) - minX * sx;
	const y = alignOffset(align.slice(5), remainingY) - minY * sy;

	if (responsive) {
		return { path, transform: `translate(${x}px, ${y}px) scale(${sx}, ${sy})` };
	}

	// Keep the items at their natural size by scaling the path alone.
	if (!path || (sx === 1 && sy === 1 && x === 0 && y === 0)) {
		return { path, transform: undefined };
	}

	const scaledPath = SVGPathCommander.transformPath(path, {
		origin: [0, 0],
		scale: [sx, sy],
		translate: [x, y],
	});
	return { path: SVGPathCommander.pathToString(scaledPath), transform: undefined };
}

function alignOffset(align: string, remaining: number) {
	if (align === "Max") return remaining;
	if (align === "Mid") return remaining / 2;
	return 0;
}

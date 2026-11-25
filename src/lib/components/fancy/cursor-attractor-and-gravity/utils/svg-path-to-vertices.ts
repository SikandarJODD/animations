import SVGPathCommander from "svg-path-commander";

export interface PathVertex {
	x: number;
	y: number;
}

export function parsePathToVertices(path: string, sampleLength = 15): PathVertex[] {
	if (sampleLength <= 0) {
		throw new RangeError("sampleLength must be greater than zero");
	}

	const commander = new SVGPathCommander(path);
	const totalLength = commander.getTotalLength();
	const points: PathVertex[] = [];

	function addPoint(length: number) {
		const point = commander.getPointAtLength(length);
		const previousPoint = points.at(-1);

		if (!previousPoint || point.x !== previousPoint.x || point.y !== previousPoint.y) {
			points.push({ x: point.x, y: point.y });
		}
	}

	for (let length = 0; length < totalLength; length += sampleLength) {
		addPoint(length);
	}

	addPoint(totalLength);
	return points;
}

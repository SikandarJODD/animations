import type { PositionValue } from "../types.js";

export function calculatePosition(
	value: PositionValue | undefined,
	containerSize: number,
	elementSize: number
): number {
	if (typeof value === "string" && value.trim().endsWith("%")) {
		const percentage = Number.parseFloat(value) / 100;
		return Number.isFinite(percentage) ? containerSize * percentage : 0;
	}

	if (typeof value === "number") {
		return value;
	}

	return (containerSize - elementSize) / 2;
}

import type { Body, IBodyDefinition } from "matter-js";
import type { MotionHTMLAttributes, MotionProps, MotionValue } from "motion-sv";
import type { Snippet } from "svelte";
import type { ClassValue, HTMLAttributes } from "svelte/elements";

export type BodyType = "rectangle" | "circle" | "svg";
export type PositionValue = number | string;

export interface AttractorPoint {
	x: PositionValue;
	y: PositionValue;
}

export interface GravityProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "class"> {
	children?: Snippet;
	debug?: boolean;
	attractorPoint?: AttractorPoint;
	attractorStrength?: number;
	cursorStrength?: number;
	cursorFieldRadius?: number;
	resetOnResize?: boolean;
	addTopWall?: boolean;
	autoStart?: boolean;
	class?: ClassValue;
}

type MotionDivProps = Omit<
	MotionProps<"div"> & MotionHTMLAttributes<"div">,
	"children" | "class" | "style"
>;

export interface MatterBodyProps extends MotionDivProps {
	children?: Snippet;
	matterBodyOptions?: IBodyDefinition;
	isDraggable?: boolean;
	bodyType?: BodyType;
	sampleLength?: number;
	x?: PositionValue;
	y?: PositionValue;
	angle?: number;
	class?: ClassValue;
}

export interface GravityRef {
	start: () => void;
	stop: () => void;
	reset: () => void;
}

export interface MatterBodyMotionValues {
	x: MotionValue<number>;
	y: MotionValue<number>;
	rotate: MotionValue<number>;
}

export interface RegisteredMatterBody {
	element: HTMLElement;
	getProps: () => MatterBodyProps;
	motionValues: MatterBodyMotionValues;
	body: Body | null;
}

export interface GravityContextValue {
	registerElement: (
		id: symbol,
		element: HTMLElement,
		getProps: () => MatterBodyProps,
		motionValues: MatterBodyMotionValues
	) => void;
	unregisterElement: (id: symbol) => void;
	refreshElement: (id: symbol) => void;
}

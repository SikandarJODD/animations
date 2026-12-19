import {
	cancelFrame,
	frame,
	scroll,
	useInView,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useVelocity,
	type FrameData,
	type SpringOptions,
} from "motion-sv";
import { watch } from "runed";

export interface PathMarqueeMotionOptions {
	baseVelocity: number;
	direction: "normal" | "reverse";
	slowdownOnHover: boolean;
	slowDownFactor: number;
	slowDownSpringConfig: SpringOptions;
	useScrollVelocity: boolean;
	scrollAwareDirection: boolean;
	scrollSpringConfig: SpringOptions;
	scrollContainer?: HTMLElement | null;
	draggable: boolean;
	dragSensitivity: number;
	dragVelocityDecay: number;
	dragAwareDirection: boolean;
}

const FRAME_MS = 1000 / 60;
const DRAG_THRESHOLD = 4;
const DRAG_DECAY_WHILE_HELD = 0.9;

export function wrapProgress(progress: number) {
	return ((progress % 100) + 100) % 100;
}

/*
 *  Hover --------> speed spring ---+
 *  Scroll -------> speed and sign -+--> shared offset (0-100%)
 *  Drag ---------> fading velocity-+             |
 *                                                v
 *                                          move the items
 */
export function createPathMarqueeMotion(
	getRoot: () => HTMLElement | undefined,
	getOptions: () => PathMarqueeMotionOptions,
	hasItems: () => boolean
) {
	const offset = useMotionValue(0);
	const hoverSpeed = useMotionValue(1);
	const hoverSpring = useSpring(hoverSpeed, () => getOptions().slowDownSpringConfig);
	const scrollY = useMotionValue(0);
	const scrollVelocity = useVelocity(scrollY);
	const scrollSpring = useSpring(scrollVelocity, () => getOptions().scrollSpringConfig);
	const inView = useInView(getRoot);
	const reducedMotion = useReducedMotion();
	const canAnimate = () => inView.current && !reducedMotion.current && hasItems();

	let hovered = $state(false);
	let dragging = $state(false);
	let direction = 1;
	let momentum = 0;
	let pointer: { id: number; x: number; time: number; target: HTMLElement } | undefined;

	watch(
		() => getOptions().direction,
		(value) => {
			direction = value === "reverse" ? -1 : 1;
		}
	);

	watch(
		() => (hovered && getOptions().slowdownOnHover ? getOptions().slowDownFactor : 1),
		(speed) => hoverSpeed.set(speed)
	);

	watch(
		[
			canAnimate,
			() => getOptions().useScrollVelocity || getOptions().scrollAwareDirection,
			() => getOptions().scrollContainer,
		],
		([active, scrollEnabled, container]) => {
			if (!active || !scrollEnabled) return;

			// The first reading is the current scroll position, so it has no velocity yet.
			let firstReading = true;
			const stop = scroll(
				(_, { y }) => {
					if (firstReading) scrollY.jump(y.current);
					else scrollY.set(y.current);
					firstReading = false;
				},
				{ container: container ?? undefined }
			);

			return () => {
				stop();
				scrollVelocity.jump(0);
				scrollSpring.jump(0);
			};
		}
	);

	watch(canAnimate, (active) => {
		if (!active) {
			momentum = 0;
			return;
		}

		frame.update(advance, true);
		return () => cancelFrame(advance);
	});

	watch(
		() => getOptions().draggable,
		(enabled) => {
			if (!enabled) endDrag();
		}
	);

	function moveBy(distance: number) {
		if (distance) offset.set(wrapProgress(offset.get() + distance));
	}

	// Advance by elapsed time so high-refresh screens run at the same speed.
	function advance({ delta }: FrameData) {
		if (dragging) {
			applyDragMomentum(delta, DRAG_DECAY_WHILE_HELD);
			return;
		}

		const options = getOptions();
		const velocity = scrollSpring.get();
		if (options.scrollAwareDirection && Math.abs(velocity) > 1) {
			direction = Math.sign(velocity);
		}

		const boost = options.useScrollVelocity ? 1 + Math.abs(velocity) / 200 : 1;
		const automatic =
			(direction * options.baseVelocity * hoverSpring.get() * boost * delta) / 1000;
		const decay = Math.max(0, Math.min(options.dragVelocityDecay, 1));
		applyDragMomentum(delta, decay, automatic);
	}

	function applyDragMomentum(delta: number, decay: number, automatic = 0) {
		moveBy(automatic + momentum * delta);
		momentum *= decay ** (delta / FRAME_MS);
		if (Math.abs(momentum) < 0.001) momentum = 0;
	}

	function startDrag(event: PointerEvent & { currentTarget: HTMLElement }) {
		if (!getOptions().draggable || pointer || !event.isPrimary || event.button !== 0) return;

		momentum = 0;
		pointer = {
			id: event.pointerId,
			x: event.clientX,
			time: event.timeStamp,
			target: event.currentTarget,
		};
	}

	// Wait for real movement before capturing so taps and clicks reach the item.
	function moveDrag(event: PointerEvent) {
		if (pointer?.id !== event.pointerId) return;

		const dx = event.clientX - pointer.x;
		if (!dragging) {
			if (Math.abs(dx) < DRAG_THRESHOLD) return;

			pointer.target.setPointerCapture(pointer.id);
			dragging = true;
		}

		const options = getOptions();
		const distance = dx * options.dragSensitivity;
		if (dx) momentum = distance / Math.max(event.timeStamp - pointer.time, 1);
		pointer.x = event.clientX;
		pointer.time = event.timeStamp;

		if (options.dragAwareDirection && distance) direction = Math.sign(distance);
		if (!canAnimate()) moveBy(distance);
	}

	function endDrag(event?: PointerEvent) {
		if (!pointer || (event && event.pointerId !== pointer.id)) return;
		if (event?.type === "pointerleave" && dragging) return;

		const { id, target } = pointer;
		const shouldGlide = event?.type === "pointerup" && dragging && canAnimate();

		pointer = undefined;
		dragging = false;
		if (!shouldGlide) momentum = 0;
		if (target.hasPointerCapture(id)) target.releasePointerCapture(id);
	}

	return {
		offset,
		get dragging() {
			return dragging;
		},
		setHovered(value: boolean) {
			hovered = value;
		},
		startDrag,
		moveDrag,
		endDrag,
	};
}

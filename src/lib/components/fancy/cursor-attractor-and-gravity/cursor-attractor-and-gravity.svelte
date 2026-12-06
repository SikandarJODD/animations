<script lang="ts">
	import Matter, {
		type IChamferableBodyDefinition,
		type IBodyRenderOptions,
		type Render as MatterRender,
		type Runner as MatterRunner,
		type Vector,
	} from "matter-js";
	import { useAnimationFrame, useReducedMotion } from "motion-sv";
	import decomp from "poly-decomp";
	import { Debounced, watch } from "runed";
	import { onMount } from "svelte";

	import { useMousePosition } from "#lib/hooks/use-mouse-position.svelte.js";
	import { cn } from "#lib/utils.js";

	import { setGravityContext } from "./gravity-context.svelte.js";
	import type { GravityProps, RegisteredMatterBody } from "./types.js";
	import { calculatePosition } from "./utils/calculate-position.js";
	import { parsePathToVertices } from "./utils/svg-path-to-vertices.js";

	const { Bodies, Body, Common, Engine, Events, Render, Runner, World } = Matter;

	let {
		children,
		debug = false,
		attractorPoint = { x: 0.5, y: 0.5 },
		attractorStrength = 0.001,
		cursorStrength = 0.0005,
		cursorFieldRadius = 100,
		resetOnResize = true,
		addTopWall = true,
		autoStart = true,
		class: className,
		...props
	}: GravityProps = $props();

	let container = $state<HTMLDivElement | null>(null);
	let resizeCount = $state(0);
	let engine = Engine.create();
	let renderer: MatterRender | null = null;
	let runner: MatterRunner | null = null;
	let mounted = false;
	let initialized = false;
	let running = false;

	const bodies = new Map<symbol, RegisteredMatterBody>();
	const mousePosition = useMousePosition(() => container);
	const reducedMotion = useReducedMotion();
	const debouncedResize = new Debounced(() => resizeCount, 500);

	function bodyRenderOptions(): IBodyRenderOptions {
		return {
			fillStyle: debug ? "#888888" : "#00000000",
			strokeStyle: debug ? "#333333" : "#00000000",
			lineWidth: debug ? 3 : 0,
		};
	}

	function createBody(registration: RegisteredMatterBody) {
		if (!container) return null;

		const bodyProps = registration.getProps();
		const width = registration.element.offsetWidth;
		const height = registration.element.offsetHeight;
		const containerRect = container.getBoundingClientRect();
		const x = calculatePosition(bodyProps.x, containerRect.width, width);
		const y = calculatePosition(bodyProps.y, containerRect.height, height);
		const angle = ((bodyProps.angle ?? 0) * Math.PI) / 180;
		const options = {
			...bodyProps.matterBodyOptions,
			angle,
			render: bodyRenderOptions(),
		};

		if (bodyProps.bodyType === "circle") {
			return Bodies.circle(x, y, Math.max(width, height) / 2, options);
		}

		if (bodyProps.bodyType === "svg") {
			const vertexSets = Array.from(registration.element.querySelectorAll("path"))
				.map((path) => path.getAttribute("d"))
				.filter((path): path is string => Boolean(path))
				.map((path) => parsePathToVertices(path, bodyProps.sampleLength))
				.filter((vertices) => vertices.length >= 3) as Vector[][];

			if (vertexSets.length === 0) {
				throw new Error('MatterBody with bodyType="svg" requires a valid SVG path');
			}

			return Bodies.fromVertices(x, y, vertexSets, options);
		}

		return Bodies.rectangle(x, y, width, height, options as IChamferableBodyDefinition);
	}

	function syncBody(registration: RegisteredMatterBody) {
		if (!registration.body) return;

		registration.motionValues.x.set(
			registration.body.position.x - registration.element.offsetWidth / 2
		);
		registration.motionValues.y.set(
			registration.body.position.y - registration.element.offsetHeight / 2
		);
		registration.motionValues.rotate.set((registration.body.angle * 180) / Math.PI);
	}

	function addBody(registration: RegisteredMatterBody) {
		const body = createBody(registration);
		if (!body) return;

		registration.body = body;
		World.add(engine.world, body);
		syncBody(registration);
	}

	function removeBody(registration: RegisteredMatterBody) {
		if (!registration.body) return;

		World.remove(engine.world, registration.body);
		registration.body = null;
	}

	setGravityContext({
		registerElement(id, element, getProps, motionValues) {
			const registration: RegisteredMatterBody = {
				element,
				getProps,
				motionValues,
				body: null,
			};

			bodies.set(id, registration);
			if (initialized) addBody(registration);
		},
		unregisterElement(id) {
			const registration = bodies.get(id);
			if (!registration) return;

			removeBody(registration);
			bodies.delete(id);
		},
		refreshElement(id) {
			const registration = bodies.get(id);
			if (!registration || !initialized) return;

			removeBody(registration);
			addBody(registration);
		},
	});

	function resolveAttractorCoordinate(value: number | string, size: number): number {
		if (typeof value === "string") {
			const percentage = Number.parseFloat(value) / 100;
			return Number.isFinite(percentage) ? size * percentage : 0;
		}

		return size * value;
	}

	function applyForces() {
		if (!container) return;

		const { width, height } = container.getBoundingClientRect();
		const attractorX = resolveAttractorCoordinate(attractorPoint.x, width);
		const attractorY = resolveAttractorCoordinate(attractorPoint.y, height);

		for (const body of engine.world.bodies) {
			if (body.isStatic) continue;

			const dx = attractorX - body.position.x;
			const dy = attractorY - body.position.y;
			const distance = Math.hypot(dx, dy);

			if (distance > 0) {
				Body.applyForce(body, body.position, {
					x: (dx / distance) * attractorStrength * body.mass,
					y: (dy / distance) * attractorStrength * body.mass,
				});
			}

			if (mousePosition.x <= 0 || mousePosition.y <= 0) continue;

			const cursorDx = mousePosition.x - body.position.x;
			const cursorDy = mousePosition.y - body.position.y;
			const cursorDistance = Math.hypot(cursorDx, cursorDy);

			if (cursorDistance > 0 && cursorDistance < cursorFieldRadius) {
				Body.applyForce(body, body.position, {
					x: (cursorDx / cursorDistance) * cursorStrength * body.mass,
					y: (cursorDy / cursorDistance) * cursorStrength * body.mass,
				});
			}
		}
	}

	function addWalls(width: number, height: number) {
		const wallOptions = {
			isStatic: true,
			friction: 1,
			render: { visible: debug },
		};
		const walls = [
			Bodies.rectangle(width / 2, height + 10, width, 20, wallOptions),
			Bodies.rectangle(width + 10, height / 2, 20, height, wallOptions),
			Bodies.rectangle(-10, height / 2, 20, height, wallOptions),
		];

		if (addTopWall) {
			walls.push(Bodies.rectangle(width / 2, -10, width, 20, wallOptions));
		}

		World.add(engine.world, walls);
	}

	function destroyWorld() {
		stop();
		Events.off(engine, "beforeUpdate", applyForces);

		if (renderer) {
			Render.stop(renderer);
			renderer.canvas.remove();
			renderer = null;
		}

		World.clear(engine.world, false);
		Engine.clear(engine);
		for (const registration of bodies.values()) registration.body = null;
		runner = null;
		initialized = false;
	}

	function initializeWorld(shouldStart: boolean) {
		if (!container) return;

		engine = Engine.create();
		engine.gravity.x = 0;
		engine.gravity.y = 0;
		Common.setDecomp(decomp);

		const width = container.offsetWidth;
		const height = container.offsetHeight;
		addWalls(width, height);

		renderer = Render.create({
			element: container,
			engine,
			options: {
				width,
				height,
				wireframes: false,
				background: "#00000000",
			},
		});
		renderer.canvas.style.pointerEvents = "none";
		renderer.canvas.style.position = "absolute";
		renderer.canvas.style.inset = "0";

		runner = Runner.create();
		Events.on(engine, "beforeUpdate", applyForces);
		initialized = true;

		for (const registration of bodies.values()) addBody(registration);

		if (shouldStart && !reducedMotion.current) start();
	}

	function rebuildWorld(shouldStart = running) {
		destroyWorld();
		initializeWorld(shouldStart);
	}

	export function start() {
		if (!initialized || !runner || !renderer || running || reducedMotion.current) return;

		runner.enabled = true;
		Runner.run(runner, engine);
		Render.run(renderer);
		running = true;
	}

	export function stop() {
		if (!running) return;

		if (runner) {
			runner.enabled = false;
			Runner.stop(runner);
		}
		if (renderer) Render.stop(renderer);
		running = false;
	}

	export function reset() {
		if (!mounted) return;
		rebuildWorld(running);
	}

	watch(
		() => debouncedResize.current,
		() => {
			if (mounted && resetOnResize) rebuildWorld();
		},
		{ lazy: true }
	);

	watch(
		[() => debug, () => addTopWall],
		() => {
			if (mounted) rebuildWorld();
		},
		{ lazy: true }
	);

	watch(
		() => autoStart,
		(shouldStart) => {
			if (!mounted) return;
			if (shouldStart) start();
			else stop();
		},
		{ lazy: true }
	);

	watch(
		() => reducedMotion.current,
		(shouldReduceMotion) => {
			if (!mounted) return;
			if (shouldReduceMotion) stop();
			else if (autoStart) start();
		},
		{ lazy: true }
	);

	useAnimationFrame(() => {
		if (!running) return;
		for (const registration of bodies.values()) syncBody(registration);
	});

	onMount(() => {
		mounted = true;
		initializeWorld(autoStart);

		function handleResize() {
			resizeCount += 1;
		}

		window.addEventListener("resize", handleResize);

		return () => {
			mounted = false;
			window.removeEventListener("resize", handleResize);
			debouncedResize.cancel();
			destroyWorld();
		};
	});
</script>

<div bind:this={container} class={cn("absolute top-0 left-0 h-full w-full", className)} {...props}>
	{@render children?.()}
</div>

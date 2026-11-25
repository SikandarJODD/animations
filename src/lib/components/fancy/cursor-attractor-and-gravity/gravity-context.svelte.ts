import { getContext, setContext } from "svelte";

import type { GravityContextValue } from "./types.js";

const GRAVITY_CONTEXT_KEY = Symbol("cursor-attractor-and-gravity");

export function setGravityContext(value: GravityContextValue): GravityContextValue {
	setContext(GRAVITY_CONTEXT_KEY, value);
	return value;
}

export function useGravityContext(): GravityContextValue {
	const context = getContext<GravityContextValue | undefined>(GRAVITY_CONTEXT_KEY);

	if (!context) {
		throw new Error("MatterBody must be used within CursorAttractorAndGravity");
	}

	return context;
}

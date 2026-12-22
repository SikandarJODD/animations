import { untrack } from "svelte";

export function useResizeObserver(getContainerRef: () => HTMLElement | null, callback: () => void) {
	$effect(() => {
		const containerRef = getContainerRef();
		if (!containerRef) return;

		const resizeObserver = new ResizeObserver(() => {
			callback();
		});

		resizeObserver.observe(containerRef);

		untrack(callback);

		return () => {
			resizeObserver.disconnect();
		};
	});
}

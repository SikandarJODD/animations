const VIDEO_FILE = /^data:video\/|\.(mp4|webm|ogv|mov|m4v)(\?|#|$)/i;

export type Media = HTMLImageElement | HTMLVideoElement;

export function loadMedia(src: string, onReady: (element: Media) => void, onError: () => void) {
	const video = VIDEO_FILE.test(src) ? document.createElement("video") : null;
	const element = video ?? new Image();
	const readyEvent = video ? "loadeddata" : "load";
	const ready = () => onReady(element);

	element.crossOrigin = "anonymous";
	if (element instanceof HTMLVideoElement) {
		element.muted = true;
		element.loop = true;
		element.playsInline = true;
		element.preload = "auto";
	} else {
		element.decoding = "async";
	}
	element.addEventListener(readyEvent, ready, { once: true });
	element.addEventListener("error", onError, { once: true });
	element.src = src;

	return {
		video,
		dispose() {
			element.removeEventListener(readyEvent, ready);
			element.removeEventListener("error", onError);
			video?.pause();
			element.removeAttribute("src");
			video?.load();
		},
	};
}

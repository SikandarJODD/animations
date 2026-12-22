import { cssData } from "./css-data";
import { data } from "./data";

export const variantDocs = {
	selection:
		"Start with the CSS-driven version for a new install. Pick the Motion-driven version if you need animated width between phrases or `fixedWidth`. If you already use `DiaTextReveal`, keep that import for the Motion-driven version. Both variants depend on `motion-sv`.",
	variants: [
		{
			value: "css",
			label: "CSS",
			title: "CSS-driven",
			description:
				"CSS keyframes animate the sweep. Motion SV handles viewport and reduced-motion detection. JavaScript schedules phrase rotation.",
			docs: cssData,
		},
		{
			value: "motion",
			label: "Motion",
			title: "Motion-driven (JavaScript)",
			description:
				"Motion SV drives the sweep and can animate the width between rotating phrases.",
			docs: data,
		},
	],
	credit: { label: "CSS version by", name: "Jaydip Sanghani", url: "https://jaydip.me/" },
};

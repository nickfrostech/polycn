/** @format */

import type { ComponentSchema } from "../../types";

export const buttonSchema: ComponentSchema = {
	name: "button",
	title: "Button",
	description:
		"Displays a button or a component that looks like a button, built on Base UI.",
	targetPath: "ui/button.tsx",
	dependencies: ["@base-ui/react", "class-variance-authority"],
	registryDependencies: [],
	requiredVariants: {
		variant: [
			"default",
			"outline",
			"secondary",
			"ghost",
			"destructive",
			"link",
		],
		size: [
			"default",
			"xs",
			"sm",
			"lg",
			"icon",
			"icon-xs",
			"icon-sm",
			"icon-lg",
		],
	},
	variantFallbacks: {
		variant: {
			ghost: "outline",
			link: "ghost",
			secondary: "outline",
		},
	},
};

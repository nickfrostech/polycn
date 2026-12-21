/** @format */

import type { DesignTokens } from "../../types";

export const brutalTokens: DesignTokens = {
	style: "brutal",
	label: "Brutal",
	category: "brutalist",
	tier: "core",
	author: "PolyCN Core",
	authorUrl: "https://github.com/nickfrostech/polycn",
	description:
		"High-contrast neobrutalist aesthetic with thick 2px borders, selective hard offset shadows on primary surfaces (flat sharp edges on small elements like badges, avatars, icons, and kbd), and customizable --poly-brutal-radius (defaults to 0px).",
	cssVars: {
		light: {
			"--poly-brutal-radius": "0px",
		},
		dark: {
			"--poly-brutal-radius": "0px",
		},
	},
};

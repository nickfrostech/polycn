import type { DesignTokens } from "../../types"

export const frostedTokens: DesignTokens = {
  style: "frosted",
  label: "Frosted",
  category: "glass",
  tier: "core",
  author: "PolyCN Core",
  authorUrl: "https://github.com/nickfrostech/polycn",
  description:
    "Pure matte background-blur surfaces with soft diffused translucency and zero glossy outlines.",
  cssVars: {
    light: {
      "--poly-frosted-surface": "rgba(255, 255, 255, 0.55)",
      "--poly-frosted-muted": "rgba(244, 244, 245, 0.6)",
    },
    dark: {
      "--poly-frosted-surface": "rgba(24, 24, 27, 0.55)",
      "--poly-frosted-muted": "rgba(39, 39, 42, 0.6)",
    },
  },
}

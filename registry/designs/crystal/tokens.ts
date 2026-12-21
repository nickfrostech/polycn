import type { DesignTokens } from "../../types"

export const crystalTokens: DesignTokens = {
  style: "crystal",
  label: "Crystal",
  category: "glass",
  tier: "core",
  author: "PolyCN Core",
  authorUrl: "https://github.com/nickfrostech/polycn",
  description:
    "Clear glossy glassmorphism with diagonal specular light sheen, crisp inset rims, and vivid backdrop refraction.",
  cssVars: {
    light: {
      "--poly-crystal-surface": "rgba(255, 255, 255, 0.28)",
      "--poly-crystal-border": "rgba(255, 255, 255, 0.6)",
      "--poly-crystal-specular": "rgba(255, 255, 255, 0.85)",
    },
    dark: {
      "--poly-crystal-surface": "rgba(255, 255, 255, 0.08)",
      "--poly-crystal-border": "rgba(255, 255, 255, 0.2)",
      "--poly-crystal-specular": "rgba(255, 255, 255, 0.35)",
    },
  },
}


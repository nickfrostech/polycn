import type { DesignTokens } from "../../types"

export const vanguardTokens: DesignTokens = {
  style: "vanguard",
  label: "Vanguard",
  category: "gaming",
  tier: "core",
  author: "PolyCN Core",
  authorUrl: "https://github.com/nickfrostech/polycn",
  description:
    "Tactical sci-fi HUD style with selective 45-degree angular chamfers on primary surfaces (clean sharp edges on small elements like badges, avatars, kbd, and progress), monospace framing, and theme-keyed laser glow.",
  cssVars: {
    light: {
      "--poly-vanguard-glow":
        "color-mix(in oklch, var(--primary), transparent 65%)",
    },
    dark: {
      "--poly-vanguard-glow":
        "color-mix(in oklch, var(--primary), transparent 55%)",
    },
  },
}


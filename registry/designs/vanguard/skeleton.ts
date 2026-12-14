import type { SlotRecipe } from "../../types"

export const vanguardSkeletonRecipe: SlotRecipe = {
  component: "skeleton",
  style: "vanguard",
  slots: {
    root: "animate-pulse rounded-none border border-primary/25 bg-primary/10 [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,6px_100%,0_calc(100%-6px))]",
  },
}

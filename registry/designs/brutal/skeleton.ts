import type { SlotRecipe } from "../../types"

export const brutalSkeletonRecipe: SlotRecipe = {
  component: "skeleton",
  style: "brutal",
  slots: {
    root: "animate-pulse rounded-[var(--poly-brutal-radius,0px)] border border-foreground/25 bg-muted",
  },
}

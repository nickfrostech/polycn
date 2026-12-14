import type { SlotRecipe } from "../../types"

export const frostedSkeletonRecipe: SlotRecipe = {
  component: "skeleton",
  style: "frosted",
  slots: {
    root: "animate-pulse rounded-xl bg-white/55 dark:bg-white/12 backdrop-blur-2xl",
  },
}

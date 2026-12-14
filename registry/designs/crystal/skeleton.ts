import type { SlotRecipe } from "../../types"

export const crystalSkeletonRecipe: SlotRecipe = {
  component: "skeleton",
  style: "crystal",
  slots: {
    root: "animate-pulse rounded-xl border border-white/55 dark:border-white/18 bg-gradient-to-br from-white/45 via-white/20 to-white/10 dark:from-white/14 dark:via-white/7 dark:to-white/4 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]",
  },
}

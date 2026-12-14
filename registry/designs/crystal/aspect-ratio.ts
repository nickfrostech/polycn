import type { SlotRecipe } from "../../types"

export const crystalAspectRatioRecipe: SlotRecipe = {
  component: "aspect-ratio",
  style: "crystal",
  slots: {
    root: "relative aspect-(--ratio) overflow-hidden rounded-2xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/40 via-white/20 to-white/10 dark:from-white/12 dark:via-white/6 dark:to-white/4 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_24px_rgba(0,0,0,0.08)]",
  },
}

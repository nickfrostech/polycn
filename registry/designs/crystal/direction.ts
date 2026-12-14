import type { SlotRecipe } from "../../types"

export const crystalDirectionRecipe: SlotRecipe = {
  component: "direction",
  style: "crystal",
  slots: {
    root: "w-full rounded-2xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 p-3 text-sm backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_6px_20px_rgba(0,0,0,0.06)]",
  },
}

import type { SlotRecipe } from "../../types"

export const crystalMarkerRecipe: SlotRecipe = {
  component: "marker",
  style: "crystal",
  slots: {
    root: "inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-white/65 dark:border-white/25 bg-gradient-to-br from-white/60 to-white/25 dark:from-white/18 dark:to-white/8 px-1.5 font-mono text-[10px] font-semibold text-foreground backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-all hover:border-primary/70 hover:bg-primary hover:text-primary-foreground",
    group: "inline-flex items-center gap-1 align-baseline",
  },
}

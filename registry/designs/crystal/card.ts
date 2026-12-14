import type { SlotRecipe } from "../../types"

export const crystalCardRecipe: SlotRecipe = {
  component: "card",
  style: "crystal",
  slots: {
    root: "rounded-2xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/15 dark:from-white/14 dark:via-white/8 dark:to-white/4 backdrop-blur-xl backdrop-saturate-150 text-card-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-1px_0_rgba(255,255,255,0.2),0_12px_36px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),inset_0_-1px_0_rgba(255,255,255,0.06),0_16px_40px_rgba(0,0,0,0.45)] transition-all",
    header:
      "flex flex-col space-y-1.5 p-6 border-b border-white/40 dark:border-white/15",
    title: "font-bold leading-none tracking-tight text-base text-foreground",
    description: "text-xs text-foreground/70 dark:text-white/70",
    content: "p-6",
    footer:
      "flex items-center p-6 pt-4 border-t border-white/40 dark:border-white/15 bg-white/15 dark:bg-white/[0.04] rounded-b-2xl",
  },
}


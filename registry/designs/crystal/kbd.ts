import type { SlotRecipe } from "../../types"

export const crystalKbdRecipe: SlotRecipe = {
  component: "kbd",
  style: "crystal",
  slots: {
    root: "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-lg border border-white/70 dark:border-white/25 bg-gradient-to-br from-white/55 via-white/30 to-white/15 dark:from-white/18 dark:via-white/10 dark:to-white/5 px-1.5 backdrop-blur-xl font-mono text-[11px] font-semibold text-foreground dark:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_6px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_2px_8px_rgba(0,0,0,0.35)] select-none",
  },
}

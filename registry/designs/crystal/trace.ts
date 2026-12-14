import type { SlotRecipe } from "../../types"

export const crystalTraceRecipe: SlotRecipe = {
  component: "trace",
  style: "crystal",
  slots: {
    root: "flex w-full flex-col divide-y divide-white/40 dark:divide-white/15 rounded-2xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 text-foreground backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_24px_rgba(0,0,0,0.08)]",
    item: "flex flex-col",
    trigger:
      "flex w-full items-center gap-2 px-3.5 py-2.5 text-left text-xs transition-colors hover:bg-white/35 dark:hover:bg-white/10 disabled:cursor-default disabled:hover:bg-transparent",
    indicator: "flex shrink-0 items-center justify-center",
    title: "flex-1 truncate font-medium text-foreground",
    duration: "font-mono text-[11px] text-foreground/65 dark:text-white/60 tabular-nums",
    content:
      "border-t border-white/40 dark:border-white/15 bg-white/25 dark:bg-white/5 px-3.5 py-2 font-mono text-xs text-foreground/75",
  },
}

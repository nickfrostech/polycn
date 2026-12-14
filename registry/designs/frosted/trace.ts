import type { SlotRecipe } from "../../types"

export const frostedTraceRecipe: SlotRecipe = {
  component: "trace",
  style: "frosted",
  slots: {
    root: "flex w-full flex-col divide-y divide-foreground/8 rounded-2xl bg-white/55 dark:bg-neutral-900/55 text-foreground backdrop-blur-3xl backdrop-saturate-125",
    item: "flex flex-col",
    trigger:
      "flex w-full items-center gap-2 px-3.5 py-2.5 text-left text-xs transition-colors hover:bg-white/50 dark:hover:bg-white/6 disabled:cursor-default disabled:hover:bg-transparent",
    indicator: "flex shrink-0 items-center justify-center",
    title: "flex-1 truncate font-medium text-foreground",
    duration: "font-mono text-[11px] text-muted-foreground tabular-nums",
    content:
      "border-t border-foreground/8 bg-white/30 dark:bg-white/4 px-3.5 py-2 font-mono text-xs text-muted-foreground",
  },
}

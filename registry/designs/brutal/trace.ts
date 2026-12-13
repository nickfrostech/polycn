import type { SlotRecipe } from "../../types"

export const brutalTraceRecipe: SlotRecipe = {
  component: "trace",
  style: "brutal",
  slots: {
    root: "flex w-full flex-col divide-y-2 divide-foreground rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0_var(--foreground)]",
    item: "flex flex-col",
    trigger:
      "flex w-full items-center gap-2 px-3 py-2 text-left text-xs transition-colors hover:bg-secondary/40 disabled:cursor-default disabled:hover:bg-transparent",
    indicator: "flex shrink-0 items-center justify-center",
    title: "flex-1 truncate font-black uppercase tracking-tight text-foreground",
    duration: "font-mono text-[11px] font-bold text-muted-foreground tabular-nums",
    content:
      "border-t-2 border-foreground bg-secondary/30 px-3 py-2 font-mono text-xs font-medium text-foreground",
  },
}

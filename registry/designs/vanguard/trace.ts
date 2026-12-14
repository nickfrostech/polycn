import type { SlotRecipe } from "../../types"

export const vanguardTraceRecipe: SlotRecipe = {
  component: "trace",
  style: "vanguard",
  slots: {
    root: "flex w-full flex-col divide-y divide-primary/25 rounded-none border border-primary/45 bg-white/90 dark:bg-neutral-950/85 text-foreground [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",
    item: "flex flex-col",
    trigger:
      "flex w-full items-center gap-2 px-3 py-2 text-left font-mono text-xs transition-colors hover:bg-primary/10 disabled:cursor-default disabled:hover:bg-transparent",
    indicator: "flex shrink-0 items-center justify-center",
    title: "flex-1 truncate font-semibold uppercase tracking-wider text-foreground",
    duration: "font-mono text-[10px] text-primary/75 tabular-nums",
    content:
      "border-t border-primary/25 bg-primary/5 px-3 py-2 font-mono text-[11px] text-muted-foreground",
  },
}

import type { SlotRecipe } from "../../types"

export const defaultTraceRecipe: SlotRecipe = {
  component: "trace",
  style: "default",
  slots: {
    root: "flex w-full flex-col divide-y rounded-lg border bg-card text-card-foreground",
    item: "flex flex-col",
    trigger:
      "flex w-full items-center gap-2 px-3 py-2 text-left text-xs transition-colors hover:bg-muted/50 disabled:cursor-default disabled:hover:bg-transparent",
    indicator: "flex shrink-0 items-center justify-center",
    title: "flex-1 truncate font-medium text-foreground",
    duration: "font-mono text-[11px] text-muted-foreground tabular-nums",
    content: "border-t bg-muted/30 px-3 py-2 font-mono text-xs text-muted-foreground",
  },
}

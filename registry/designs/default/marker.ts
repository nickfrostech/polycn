import type { SlotRecipe } from "../../types"

export const defaultMarkerRecipe: SlotRecipe = {
  component: "marker",
  style: "default",
  slots: {
    root: "inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground",
    group: "inline-flex items-center gap-1 align-baseline",
  },
}

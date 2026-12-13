import type { SlotRecipe } from "../../types"

export const brutalMarkerRecipe: SlotRecipe = {
  component: "marker",
  style: "brutal",
  slots: {
    root: "inline-flex h-5 min-w-5 items-center justify-center rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-secondary px-1.5 font-mono text-[10px] font-black text-foreground transition-colors hover:bg-primary hover:text-primary-foreground",
    group: "inline-flex items-center gap-1 align-baseline",
  },
}

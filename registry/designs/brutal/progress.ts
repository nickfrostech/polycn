import type { SlotRecipe } from "../../types"

export const brutalProgressRecipe: SlotRecipe = {
  component: "progress",
  style: "brutal",
  slots: {
    root: "flex w-full flex-col gap-1.5",
    track:
      "relative h-3 w-full overflow-hidden rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background",
    indicator:
      "h-full border-r-2 border-foreground bg-primary transition-all duration-300",
    label: "text-xs font-black uppercase tracking-wider text-foreground",
    value: "text-xs font-black text-foreground tabular-nums",
  },
}

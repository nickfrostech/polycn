import type { SlotRecipe } from "../../types"

export const brutalDirectionRecipe: SlotRecipe = {
  component: "direction",
  style: "brutal",
  slots: {
    root: "w-full rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background p-3 text-sm font-bold shadow-[3px_3px_0_var(--foreground)]",
  },
}

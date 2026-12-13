import type { SlotRecipe } from "../../types"

export const brutalLabelRecipe: SlotRecipe = {
  component: "label",
  style: "brutal",
  slots: {
    root: "flex items-center gap-2 text-xs leading-none font-black uppercase tracking-wider select-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
  },
}

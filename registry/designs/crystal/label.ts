import type { SlotRecipe } from "../../types"

export const crystalLabelRecipe: SlotRecipe = {
  component: "label",
  style: "crystal",
  slots: {
    root: "flex items-center gap-2 text-sm leading-none font-semibold tracking-tight select-none text-foreground/90 dark:text-white/90 peer-disabled:cursor-not-allowed peer-disabled:opacity-40",
  },
}

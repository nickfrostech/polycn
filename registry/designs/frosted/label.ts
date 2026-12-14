import type { SlotRecipe } from "../../types"

export const frostedLabelRecipe: SlotRecipe = {
  component: "label",
  style: "frosted",
  slots: {
    root: "flex items-center gap-2 text-sm leading-none font-medium tracking-tight select-none text-foreground/85 peer-disabled:cursor-not-allowed peer-disabled:opacity-45",
  },
}

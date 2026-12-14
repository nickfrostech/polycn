import type { SlotRecipe } from "../../types"

export const crystalCollapsibleRecipe: SlotRecipe = {
  component: "collapsible",
  style: "crystal",
  slots: {
    root: "w-full",
    trigger: "",
    content: "overflow-hidden",
  },
}

import type { SlotRecipe } from "../../types"

export const brutalCollapsibleRecipe: SlotRecipe = {
  component: "collapsible",
  style: "brutal",
  slots: {
    root: "w-full",
    trigger: "",
    content: "overflow-hidden",
  },
}

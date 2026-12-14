import type { SlotRecipe } from "../../types"

export const frostedCollapsibleRecipe: SlotRecipe = {
  component: "collapsible",
  style: "frosted",
  slots: {
    root: "w-full",
    trigger: "",
    content: "overflow-hidden",
  },
}

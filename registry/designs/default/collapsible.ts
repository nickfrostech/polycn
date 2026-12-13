import type { SlotRecipe } from "../../types"

export const defaultCollapsibleRecipe: SlotRecipe = {
  component: "collapsible",
  style: "default",
  slots: {
    root: "w-full",
    trigger: "",
    content: "overflow-hidden",
  },
}

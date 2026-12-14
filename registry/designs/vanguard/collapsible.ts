import type { SlotRecipe } from "../../types"

export const vanguardCollapsibleRecipe: SlotRecipe = {
  component: "collapsible",
  style: "vanguard",
  slots: {
    root: "w-full font-mono",
    trigger: "",
    content: "overflow-hidden",
  },
}

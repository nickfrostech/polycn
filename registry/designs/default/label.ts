import type { SlotRecipe } from "../../types"

export const defaultLabelRecipe: SlotRecipe = {
  component: "label",
  style: "default",
  slots: {
    root: "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
  },
}

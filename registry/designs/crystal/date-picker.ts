import type { SlotRecipe } from "../../types"

export const crystalDatePickerRecipe: SlotRecipe = {
  component: "date-picker",
  style: "crystal",
  slots: {
    trigger:
      "w-full justify-start text-left font-normal data-[empty=true]:text-foreground/60",
    popoverContent: "w-auto p-1",
  },
}

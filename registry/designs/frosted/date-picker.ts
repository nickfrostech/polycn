import type { SlotRecipe } from "../../types"

export const frostedDatePickerRecipe: SlotRecipe = {
  component: "date-picker",
  style: "frosted",
  slots: {
    trigger:
      "w-full justify-start text-left font-normal data-[empty=true]:text-muted-foreground",
    popoverContent: "w-auto p-1",
  },
}

import type { SlotRecipe } from "../../types"

export const brutalDatePickerRecipe: SlotRecipe = {
  component: "date-picker",
  style: "brutal",
  slots: {
    trigger:
      "w-full justify-start text-left font-bold data-[empty=true]:text-muted-foreground",
    popoverContent: "w-auto p-0",
  },
}

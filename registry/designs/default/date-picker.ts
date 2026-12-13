import type { SlotRecipe } from "../../types"

export const defaultDatePickerRecipe: SlotRecipe = {
  component: "date-picker",
  style: "default",
  slots: {
    trigger:
      "w-full justify-start text-left font-normal data-[empty=true]:text-muted-foreground",
    popoverContent: "w-auto p-0",
  },
}

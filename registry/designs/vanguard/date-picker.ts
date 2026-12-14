import type { SlotRecipe } from "../../types"

export const vanguardDatePickerRecipe: SlotRecipe = {
  component: "date-picker",
  style: "vanguard",
  slots: {
    trigger:
      "w-full justify-start text-left font-mono text-xs data-[empty=true]:text-primary/55",
    popoverContent: "w-auto p-0",
  },
}

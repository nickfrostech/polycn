import type { SlotRecipe } from "../../types"

export const crystalSpinnerRecipe: SlotRecipe = {
  component: "spinner",
  style: "crystal",
  slots: {
    root: "block size-4 shrink-0 origin-center animate-spin text-primary",
  },
}

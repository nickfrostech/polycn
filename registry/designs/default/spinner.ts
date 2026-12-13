import type { SlotRecipe } from "../../types"

export const defaultSpinnerRecipe: SlotRecipe = {
  component: "spinner",
  style: "default",
  slots: {
    root: "block size-4 shrink-0 origin-center animate-spin text-foreground",
  },
}

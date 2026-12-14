import type { SlotRecipe } from "../../types"

export const frostedSpinnerRecipe: SlotRecipe = {
  component: "spinner",
  style: "frosted",
  slots: {
    root: "block size-4 shrink-0 origin-center animate-spin text-primary/80",
  },
}

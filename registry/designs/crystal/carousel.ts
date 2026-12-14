import type { SlotRecipe } from "../../types"

export const crystalCarouselRecipe: SlotRecipe = {
  component: "carousel",
  style: "crystal",
  slots: {
    root: "relative",
    navButton: "absolute touch-manipulation rounded-full",
  },
}

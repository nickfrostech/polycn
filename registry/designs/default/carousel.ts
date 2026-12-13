import type { SlotRecipe } from "../../types"

export const defaultCarouselRecipe: SlotRecipe = {
  component: "carousel",
  style: "default",
  slots: {
    root: "relative",
    navButton: "absolute touch-manipulation rounded-full",
  },
}

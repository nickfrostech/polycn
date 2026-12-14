import type { SlotRecipe } from "../../types"

export const frostedCarouselRecipe: SlotRecipe = {
  component: "carousel",
  style: "frosted",
  slots: {
    root: "relative",
    navButton: "absolute touch-manipulation rounded-full",
  },
}

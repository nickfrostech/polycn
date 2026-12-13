import type { SlotRecipe } from "../../types"

export const brutalCarouselRecipe: SlotRecipe = {
  component: "carousel",
  style: "brutal",
  slots: {
    root: "relative",
    navButton:
      "absolute touch-manipulation rounded-[var(--poly-brutal-radius,0px)]",
  },
}

import type { SlotRecipe } from "../../types"

export const vanguardCarouselRecipe: SlotRecipe = {
  component: "carousel",
  style: "vanguard",
  slots: {
    root: "relative",
    navButton: "absolute touch-manipulation rounded-none",
  },
}

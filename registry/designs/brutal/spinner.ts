import type { SlotRecipe } from "../../types"

export const brutalSpinnerRecipe: SlotRecipe = {
  component: "spinner",
  style: "brutal",
  slots: {
    root: "block size-4 shrink-0 text-foreground",
  },
  css: {
    "@keyframes poly-brutal-square": {
      "0%": "stroke-dashoffset: 0",
      "100%": "stroke-dashoffset: -72",
    },
  },
}

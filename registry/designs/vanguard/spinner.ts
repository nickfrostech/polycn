import type { SlotRecipe } from "../../types"

export const vanguardSpinnerRecipe: SlotRecipe = {
  component: "spinner",
  style: "vanguard",
  slots: {
    root: "block size-4 shrink-0 text-primary",
  },
  css: {
    "@keyframes poly-vanguard-trace": {
      "0%": "stroke-dashoffset: 0",
      "20%, 25%": "stroke-dashoffset: -18.5",
      "45%, 50%": "stroke-dashoffset: -37",
      "70%, 75%": "stroke-dashoffset: -55.5",
      "95%, 100%": "stroke-dashoffset: -74",
    },
  },
}

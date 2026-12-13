import type { SlotRecipe } from "../../types"

export const defaultAspectRatioRecipe: SlotRecipe = {
  component: "aspect-ratio",
  style: "default",
  slots: {
    root: "relative aspect-(--ratio) overflow-hidden rounded-md",
  },
}

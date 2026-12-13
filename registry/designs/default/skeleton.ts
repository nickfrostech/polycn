import type { SlotRecipe } from "../../types"

export const defaultSkeletonRecipe: SlotRecipe = {
  component: "skeleton",
  style: "default",
  slots: {
    root: "animate-pulse rounded-md bg-muted",
  },
}

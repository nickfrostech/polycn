import type { SlotRecipe } from "../../types"

export const frostedAspectRatioRecipe: SlotRecipe = {
  component: "aspect-ratio",
  style: "frosted",
  slots: {
    root: "relative aspect-(--ratio) overflow-hidden rounded-2xl bg-white/45 dark:bg-neutral-900/45 backdrop-blur-3xl",
  },
}

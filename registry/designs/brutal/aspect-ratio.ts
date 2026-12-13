import type { SlotRecipe } from "../../types"

export const brutalAspectRatioRecipe: SlotRecipe = {
  component: "aspect-ratio",
  style: "brutal",
  slots: {
    root: "relative aspect-(--ratio) overflow-hidden rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background shadow-[4px_4px_0_var(--foreground)]",
  },
}

import type { SlotRecipe } from "../../types"

export const brutalSeparatorRecipe: SlotRecipe = {
  component: "separator",
  style: "brutal",
  slots: {
    root: "shrink-0 bg-foreground data-[orientation=horizontal]:h-[2px] data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-[2px] data-[orientation=vertical]:self-stretch",
  },
}

import type { SlotRecipe } from "../../types"

export const defaultSeparatorRecipe: SlotRecipe = {
  component: "separator",
  style: "default",
  slots: {
    root: "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
  },
}

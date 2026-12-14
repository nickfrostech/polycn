import type { SlotRecipe } from "../../types"

export const frostedSeparatorRecipe: SlotRecipe = {
  component: "separator",
  style: "frosted",
  slots: {
    root: "shrink-0 rounded-full bg-foreground/15 dark:bg-white/15 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
  },
}

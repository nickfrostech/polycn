import type { SlotRecipe } from "../../types"

export const vanguardSeparatorRecipe: SlotRecipe = {
  component: "separator",
  style: "vanguard",
  slots: {
    root: "shrink-0 bg-primary/50 shadow-[0_0_8px_color-mix(in_oklch,var(--primary),transparent_60%)] data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
  },
}

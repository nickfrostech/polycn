import type { SlotRecipe } from "../../types"

export const brutalCheckboxRecipe: SlotRecipe = {
  component: "checkbox",
  style: "brutal",
  slots: {
    root: "peer relative flex size-4 shrink-0 items-center justify-center rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background transition-colors outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 disabled:cursor-not-allowed disabled:opacity-50 data-[checked]:bg-primary data-[checked]:text-primary-foreground",
    indicator:
      "grid place-content-center text-current transition-none [&>svg]:size-3.5 [&>svg]:stroke-[3]",
  },
}

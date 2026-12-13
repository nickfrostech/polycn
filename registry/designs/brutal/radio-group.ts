import type { SlotRecipe } from "../../types"

export const brutalRadioGroupRecipe: SlotRecipe = {
  component: "radio-group",
  style: "brutal",
  slots: {
    root: "grid w-full gap-3",
    item: "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background outline-none transition-colors focus-visible:ring-2 focus-visible:ring-foreground/40 disabled:cursor-not-allowed disabled:opacity-50 data-[checked]:bg-primary",
    indicator: "flex size-full items-center justify-center",
    dot: "size-2 rounded-[var(--poly-brutal-radius,0px)] bg-primary-foreground",
  },
}

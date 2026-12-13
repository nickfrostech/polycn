import type { SlotRecipe } from "../../types"

export const brutalAccordionRecipe: SlotRecipe = {
  component: "accordion",
  style: "brutal",
  slots: {
    root: "flex w-full flex-col gap-2.5",
    item: "rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-card px-4 shadow-[4px_4px_0_var(--foreground)]",
    trigger:
      "group/accordion-trigger relative flex flex-1 items-center justify-between py-3.5 text-left text-xs font-black uppercase tracking-wider text-foreground transition-colors outline-none hover:underline focus-visible:ring-2 focus-visible:ring-foreground/40 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:text-foreground",
    content: "overflow-hidden text-sm",
    contentInner:
      "border-t-2 border-foreground/15 pt-2.5 pb-3.5 text-xs font-medium text-muted-foreground leading-relaxed",
  },
}

import type { SlotRecipe } from "../../types"

export const brutalBubbleRecipe: SlotRecipe = {
  component: "bubble",
  style: "brutal",
  slots: {
    base: "w-fit max-w-full rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground px-3.5 py-2 text-sm font-medium leading-relaxed shadow-[3px_3px_0_var(--foreground)]",
    user: "bg-primary text-primary-foreground",
    assistant: "bg-background text-foreground",
    system: "border-dashed bg-secondary/40 text-xs font-bold uppercase shadow-none",
  },
}

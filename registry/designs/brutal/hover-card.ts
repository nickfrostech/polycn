import type { SlotRecipe } from "../../types"

export const brutalHoverCardRecipe: SlotRecipe = {
  component: "hover-card",
  style: "brutal",
  slots: {
    content:
      "z-50 w-64 origin-(--transform-origin) rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-card p-4 text-sm text-foreground shadow-[5px_5px_0_var(--foreground)] transition-all duration-100 outline-hidden data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
  },
}

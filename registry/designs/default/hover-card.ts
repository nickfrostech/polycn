import type { SlotRecipe } from "../../types"

export const defaultHoverCardRecipe: SlotRecipe = {
  component: "hover-card",
  style: "default",
  slots: {
    content:
      "z-50 w-64 origin-(--transform-origin) rounded-lg bg-popover p-4 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 transition-all duration-100 outline-hidden data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
  },
}

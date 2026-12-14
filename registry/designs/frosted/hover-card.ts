import type { SlotRecipe } from "../../types"

export const frostedHoverCardRecipe: SlotRecipe = {
  component: "hover-card",
  style: "frosted",
  slots: {
    content:
      "z-50 w-64 origin-(--transform-origin) rounded-2xl bg-white/75 dark:bg-neutral-900/75 p-4 text-sm text-foreground backdrop-blur-3xl backdrop-saturate-150 shadow-[0_16px_44px_rgba(0,0,0,0.1)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.5)] transition-all duration-100 outline-hidden data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
  },
}

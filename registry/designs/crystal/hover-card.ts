import type { SlotRecipe } from "../../types"

export const crystalHoverCardRecipe: SlotRecipe = {
  component: "hover-card",
  style: "crystal",
  slots: {
    content:
      "z-50 w-64 origin-(--transform-origin) rounded-2xl border border-white/65 dark:border-white/22 bg-gradient-to-br from-white/70 via-white/50 to-white/35 dark:from-neutral-900/75 dark:via-neutral-900/55 dark:to-neutral-950/60 p-4 text-sm text-foreground dark:text-white backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_16px_44px_rgba(0,0,0,0.16)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_20px_50px_rgba(0,0,0,0.55)] transition-all duration-100 outline-hidden data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
  },
}

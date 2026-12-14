import type { SlotRecipe } from "../../types"

export const vanguardHoverCardRecipe: SlotRecipe = {
  component: "hover-card",
  style: "vanguard",
  slots: {
    content:
      "z-50 w-64 origin-(--transform-origin) rounded-none border border-primary/70 bg-white dark:bg-neutral-950 p-4 font-mono text-xs text-foreground [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))] shadow-[0_0_24px_color-mix(in_oklch,var(--primary),transparent_72%),inset_0_0_16px_color-mix(in_oklch,var(--primary),transparent_88%)] transition-all duration-100 outline-hidden data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
  },
}

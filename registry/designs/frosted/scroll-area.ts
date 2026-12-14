import type { SlotRecipe } from "../../types"

export const frostedScrollAreaRecipe: SlotRecipe = {
  component: "scroll-area",
  style: "frosted",
  slots: {
    root: "relative rounded-2xl bg-white/45 dark:bg-neutral-900/45 backdrop-blur-3xl backdrop-saturate-125",
    viewport:
      "size-full rounded-[inherit] transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
    scrollbar:
      "flex touch-none p-1 transition-colors select-none data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2.5",
    thumb:
      "relative flex-1 rounded-full bg-foreground/20 hover:bg-foreground/35 transition-colors",
  },
}

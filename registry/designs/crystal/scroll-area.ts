import type { SlotRecipe } from "../../types"

export const crystalScrollAreaRecipe: SlotRecipe = {
  component: "scroll-area",
  style: "crystal",
  slots: {
    root: "relative rounded-2xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/40 via-white/20 to-white/10 dark:from-white/10 dark:via-white/5 dark:to-white/3 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_6px_20px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_6px_24px_rgba(0,0,0,0.3)]",
    viewport:
      "size-full rounded-[inherit] transition-all outline-none focus-visible:ring-3 focus-visible:ring-primary/25",
    scrollbar:
      "flex touch-none p-1 transition-colors select-none data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2.5",
    thumb:
      "relative flex-1 rounded-full bg-white/70 dark:bg-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-white/90 dark:hover:bg-white/45 transition-colors",
  },
}

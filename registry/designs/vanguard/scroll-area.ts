import type { SlotRecipe } from "../../types"

export const vanguardScrollAreaRecipe: SlotRecipe = {
  component: "scroll-area",
  style: "vanguard",
  slots: {
    root: "relative rounded-none border border-primary/45 bg-white/90 dark:bg-neutral-950/80 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",
    viewport:
      "size-full rounded-[inherit] outline-none focus-visible:ring-1 focus-visible:ring-primary",
    scrollbar:
      "flex touch-none bg-primary/5 p-0.5 transition-colors select-none data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:border-t data-[orientation=horizontal]:border-primary/25 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2 data-[orientation=vertical]:border-l data-[orientation=vertical]:border-primary/25",
    thumb:
      "relative flex-1 rounded-none bg-primary/60 hover:bg-primary transition-colors",
  },
}

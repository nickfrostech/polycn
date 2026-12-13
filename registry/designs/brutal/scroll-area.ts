import type { SlotRecipe } from "../../types"

export const brutalScrollAreaRecipe: SlotRecipe = {
  component: "scroll-area",
  style: "brutal",
  slots: {
    root: "relative rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background",
    viewport:
      "size-full rounded-[inherit] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
    scrollbar:
      "flex touch-none bg-secondary/50 p-0.5 transition-colors select-none data-[orientation=horizontal]:h-3 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:border-t-2 data-[orientation=horizontal]:border-foreground data-[orientation=vertical]:h-full data-[orientation=vertical]:w-3 data-[orientation=vertical]:border-l-2 data-[orientation=vertical]:border-foreground",
    thumb: "relative flex-1 rounded-none bg-foreground",
  },
}

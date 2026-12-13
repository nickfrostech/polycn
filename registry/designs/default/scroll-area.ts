import type { SlotRecipe } from "../../types"

export const defaultScrollAreaRecipe: SlotRecipe = {
  component: "scroll-area",
  style: "default",
  slots: {
    root: "relative",
    viewport:
      "size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1",
    scrollbar:
      "flex touch-none p-px transition-colors select-none data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:border-t data-[orientation=horizontal]:border-t-transparent data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2.5 data-[orientation=vertical]:border-l data-[orientation=vertical]:border-l-transparent",
    thumb: "relative flex-1 rounded-full bg-border",
  },
}

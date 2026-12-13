import type { SlotRecipe } from "../../types"

export const brutalSliderRecipe: SlotRecipe = {
  component: "slider",
  style: "brutal",
  slots: {
    root: "data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full",
    control:
      "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
    track:
      "relative grow overflow-hidden rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background select-none data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2.5",
    range:
      "bg-primary select-none data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
    thumb:
      "block size-4 shrink-0 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background transition-transform select-none hover:scale-110 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground/40 disabled:pointer-events-none disabled:opacity-50",
  },
}

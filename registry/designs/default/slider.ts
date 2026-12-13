import type { SlotRecipe } from "../../types"

export const defaultSliderRecipe: SlotRecipe = {
  component: "slider",
  style: "default",
  slots: {
    root: "data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full",
    control:
      "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
    track:
      "relative grow overflow-hidden rounded-full bg-muted select-none data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5",
    range:
      "bg-primary select-none data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
    thumb:
      "block size-4 shrink-0 rounded-full border border-primary bg-white shadow-sm ring-ring/50 transition-[color,box-shadow] select-none hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50",
  },
}

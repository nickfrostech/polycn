import type { SlotRecipe } from "../../types"

export const frostedSliderRecipe: SlotRecipe = {
  component: "slider",
  style: "frosted",
  slots: {
    root: "data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full",
    control:
      "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-45 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
    track:
      "relative grow overflow-hidden rounded-full bg-white/50 dark:bg-white/12 backdrop-blur-2xl select-none data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2",
    range:
      "bg-primary/85 select-none data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
    thumb:
      "block size-4 shrink-0 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.18)] ring-primary/30 transition-all select-none hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-45",
  },
}

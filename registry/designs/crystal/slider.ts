import type { SlotRecipe } from "../../types"

export const crystalSliderRecipe: SlotRecipe = {
  component: "slider",
  style: "crystal",
  slots: {
    root: "data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full",
    control:
      "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-40 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
    track:
      "relative grow overflow-hidden rounded-full border border-white/65 dark:border-white/20 bg-white/30 dark:bg-white/10 backdrop-blur-xl shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)] select-none data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2",
    range:
      "bg-gradient-to-r from-primary/70 via-primary to-primary/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] select-none data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
    thumb:
      "block size-4 shrink-0 rounded-full border border-white/85 bg-gradient-to-br from-white via-white/90 to-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_10px_rgba(0,0,0,0.18)] ring-primary/30 transition-all select-none hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-40",
  },
}

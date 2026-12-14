import type { SlotRecipe } from "../../types"

export const vanguardSliderRecipe: SlotRecipe = {
  component: "slider",
  style: "vanguard",
  slots: {
    root: "data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full",
    control:
      "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-30 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
    track:
      "relative grow overflow-hidden rounded-none border border-primary/50 bg-primary/10 [clip-path:polygon(0_0,calc(100%-4px)_0,100%_4px,100%_100%,4px_100%,0_calc(100%-4px))] select-none data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2",
    range:
      "bg-primary shadow-[0_0_10px_color-mix(in_oklch,var(--primary),transparent_40%)] select-none data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
    thumb:
      "block size-4 shrink-0 rounded-none border border-primary bg-background dark:bg-neutral-950 [clip-path:polygon(0_0,calc(100%-4px)_0,100%_4px,100%_100%,4px_100%,0_calc(100%-4px))] shadow-[0_0_10px_color-mix(in_oklch,var(--primary),transparent_45%)] transition-all select-none hover:bg-primary/20 focus-visible:outline-hidden focus-visible:bg-primary/25 disabled:pointer-events-none disabled:opacity-30",
  },
}

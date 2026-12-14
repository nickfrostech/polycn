import type { SlotRecipe } from "../../types"

export const vanguardMarkerRecipe: SlotRecipe = {
  component: "marker",
  style: "vanguard",
  slots: {
    root: "inline-flex h-5 min-w-5 items-center justify-center rounded-none border border-primary/60 bg-primary/15 px-1.5 font-mono text-[10px] font-semibold text-primary [clip-path:polygon(0_0,calc(100%-4px)_0,100%_4px,100%_100%,4px_100%,0_calc(100%-4px))] transition-colors hover:bg-primary hover:text-primary-foreground",
    group: "inline-flex items-center gap-1 align-baseline",
  },
}

import type { SlotRecipe } from "../../types"

export const vanguardAspectRatioRecipe: SlotRecipe = {
  component: "aspect-ratio",
  style: "vanguard",
  slots: {
    root: "relative aspect-(--ratio) overflow-hidden rounded-none border border-primary/45 bg-white/90 dark:bg-neutral-950/80 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",
  },
}

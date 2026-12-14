import type { SlotRecipe } from "../../types"

export const vanguardDirectionRecipe: SlotRecipe = {
  component: "direction",
  style: "vanguard",
  slots: {
    root: "w-full rounded-none border border-primary/45 bg-white/90 dark:bg-neutral-950/85 p-3 font-mono text-xs [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]",
  },
}

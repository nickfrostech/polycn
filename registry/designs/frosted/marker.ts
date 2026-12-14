import type { SlotRecipe } from "../../types"

export const frostedMarkerRecipe: SlotRecipe = {
  component: "marker",
  style: "frosted",
  slots: {
    root: "inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white/65 dark:bg-neutral-900/65 px-1.5 font-mono text-[10px] font-medium text-foreground backdrop-blur-2xl transition-colors hover:bg-primary hover:text-primary-foreground",
    group: "inline-flex items-center gap-1 align-baseline",
  },
}

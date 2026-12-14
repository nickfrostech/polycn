import type { SlotRecipe } from "../../types"

export const frostedDirectionRecipe: SlotRecipe = {
  component: "direction",
  style: "frosted",
  slots: {
    root: "w-full rounded-2xl bg-white/50 dark:bg-neutral-900/50 p-3 text-sm backdrop-blur-3xl backdrop-saturate-125",
  },
}

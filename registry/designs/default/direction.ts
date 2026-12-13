import type { SlotRecipe } from "../../types"

export const defaultDirectionRecipe: SlotRecipe = {
  component: "direction",
  style: "default",
  slots: {
    root: "w-full rounded-md border bg-background p-3 text-sm",
  },
}

import type { SlotRecipe } from "../../types"

export const frostedDataTableRecipe: SlotRecipe = {
  component: "data-table",
  style: "frosted",
  slots: {
    root: "flex w-full flex-col gap-3",
    toolbar: "flex items-center justify-between gap-2",
    tableWrapper: "rounded-2xl overflow-hidden",
    footer: "flex items-center justify-between gap-2",
  },
}

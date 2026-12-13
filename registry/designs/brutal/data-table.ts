import type { SlotRecipe } from "../../types"

export const brutalDataTableRecipe: SlotRecipe = {
  component: "data-table",
  style: "brutal",
  slots: {
    root: "flex w-full flex-col gap-3",
    toolbar: "flex items-center justify-between gap-2",
    tableWrapper: "",
    footer: "flex items-center justify-between gap-2",
  },
}

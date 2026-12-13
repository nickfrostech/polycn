import type { SlotRecipe } from "../../types"

export const defaultDataTableRecipe: SlotRecipe = {
  component: "data-table",
  style: "default",
  slots: {
    root: "flex w-full flex-col gap-3",
    toolbar: "flex items-center justify-between gap-2",
    tableWrapper: "rounded-md border",
    footer: "flex items-center justify-between gap-2",
  },
}

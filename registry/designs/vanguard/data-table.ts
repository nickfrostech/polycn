import type { SlotRecipe } from "../../types"

export const vanguardDataTableRecipe: SlotRecipe = {
  component: "data-table",
  style: "vanguard",
  slots: {
    root: "flex w-full flex-col gap-3",
    toolbar: "flex items-center justify-between gap-2",
    tableWrapper: "",
    footer: "flex items-center justify-between gap-2 font-mono text-xs",
  },
}

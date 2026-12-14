import type { SlotRecipe } from "../../types"

export const vanguardLabelRecipe: SlotRecipe = {
  component: "label",
  style: "vanguard",
  slots: {
    root: "flex items-center gap-2 font-mono text-[11px] leading-none font-bold uppercase tracking-widest select-none text-primary peer-disabled:cursor-not-allowed peer-disabled:opacity-30",
  },
}

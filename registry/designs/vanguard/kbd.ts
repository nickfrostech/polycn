import type { SlotRecipe } from "../../types"

export const vanguardKbdRecipe: SlotRecipe = {
  component: "kbd",
  style: "vanguard",
  slots: {
    root: "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-none border border-primary/50 bg-primary/10 px-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-primary select-none",
  },
}

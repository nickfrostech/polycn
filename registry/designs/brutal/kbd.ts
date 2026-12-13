import type { SlotRecipe } from "../../types"

export const brutalKbdRecipe: SlotRecipe = {
  component: "kbd",
  style: "brutal",
  slots: {
    root: "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background px-1.5 font-mono text-[11px] font-black uppercase text-foreground select-none",
  },
}

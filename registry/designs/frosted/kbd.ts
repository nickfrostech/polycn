import type { SlotRecipe } from "../../types"

export const frostedKbdRecipe: SlotRecipe = {
  component: "kbd",
  style: "frosted",
  slots: {
    root: "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-lg bg-white/55 dark:bg-white/12 px-1.5 backdrop-blur-2xl font-mono text-[11px] font-medium text-foreground/80 shadow-[0_2px_8px_rgba(0,0,0,0.05)] select-none",
  },
}

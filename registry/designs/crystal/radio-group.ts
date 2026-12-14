import type { SlotRecipe } from "../../types"

export const crystalRadioGroupRecipe: SlotRecipe = {
  component: "radio-group",
  style: "crystal",
  slots: {
    root: "grid w-full gap-3",
    item: "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-white/70 dark:border-white/25 bg-gradient-to-br from-white/50 via-white/25 to-white/10 dark:from-white/16 dark:via-white/8 dark:to-white/4 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_8px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_10px_rgba(0,0,0,0.3)] outline-none transition-all focus-visible:ring-3 focus-visible:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-40 data-[checked]:border-white/80 data-[checked]:from-primary/80 data-[checked]:via-primary/65 data-[checked]:to-primary/50 data-[checked]:text-primary-foreground",
    indicator: "flex size-full items-center justify-center",
    dot: "size-2 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)]",
  },
}

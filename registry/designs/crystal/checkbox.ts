import type { SlotRecipe } from "../../types"

export const crystalCheckboxRecipe: SlotRecipe = {
  component: "checkbox",
  style: "crystal",
  slots: {
    root: "peer relative flex size-4 shrink-0 items-center justify-center rounded-md border border-white/65 dark:border-white/25 bg-gradient-to-br from-white/50 via-white/25 to-white/10 dark:from-white/16 dark:via-white/8 dark:to-white/4 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_2px_8px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_10px_rgba(0,0,0,0.3)] transition-all outline-none focus-visible:ring-3 focus-visible:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-40 data-[checked]:border-white/75 data-[checked]:from-primary/80 data-[checked]:via-primary/65 data-[checked]:to-primary/50 data-[checked]:text-primary-foreground",
    indicator:
      "grid place-content-center text-current transition-none [&>svg]:size-3.5",
  },
}

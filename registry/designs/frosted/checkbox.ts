import type { SlotRecipe } from "../../types"

export const frostedCheckboxRecipe: SlotRecipe = {
  component: "checkbox",
  style: "frosted",
  slots: {
    root: "peer relative flex size-4 shrink-0 items-center justify-center rounded-md border border-transparent bg-white/60 dark:bg-white/12 backdrop-blur-2xl transition-all outline-none hover:bg-white/75 dark:hover:bg-white/18 focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-45 data-[checked]:bg-primary/85 data-[checked]:text-primary-foreground dark:data-[checked]:bg-primary/80",
    indicator:
      "grid place-content-center text-current transition-none [&>svg]:size-3.5",
  },
}

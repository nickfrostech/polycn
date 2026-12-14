import type { SlotRecipe } from "../../types"

export const frostedSonnerRecipe: SlotRecipe = {
  component: "sonner",
  style: "frosted",
  slots: {
    toast:
      "group toast flex w-full items-center gap-3 rounded-2xl border border-transparent bg-white/75 dark:bg-neutral-900/75 p-4 text-foreground backdrop-blur-3xl backdrop-saturate-125 shadow-xl",
    title: "text-sm font-medium text-foreground",
    description: "text-xs text-muted-foreground",
    actionButton:
      "ml-auto rounded-xl bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground",
    cancelButton:
      "rounded-xl bg-white/60 dark:bg-white/10 px-2.5 py-1 text-xs font-medium text-foreground",
  },
}

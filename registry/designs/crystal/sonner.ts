import type { SlotRecipe } from "../../types"

export const crystalSonnerRecipe: SlotRecipe = {
  component: "sonner",
  style: "crystal",
  slots: {
    toast:
      "group toast flex w-full items-center gap-3 rounded-2xl border border-white/65 dark:border-white/20 bg-gradient-to-br from-white/75 via-white/55 to-white/40 dark:from-neutral-900/80 dark:via-neutral-900/70 dark:to-neutral-900/60 p-4 text-foreground backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_14px_36px_rgba(0,0,0,0.16)]",
    title: "text-sm font-medium text-foreground",
    description: "text-xs text-foreground/70 dark:text-white/65",
    actionButton:
      "ml-auto rounded-xl bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground",
    cancelButton:
      "rounded-xl bg-white/50 dark:bg-white/12 px-2.5 py-1 text-xs font-medium text-foreground",
  },
}

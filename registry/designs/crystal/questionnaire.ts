import type { SlotRecipe } from "../../types"

export const crystalQuestionnaireRecipe: SlotRecipe = {
  component: "questionnaire",
  style: "crystal",
  slots: {
    root: "flex w-full flex-col gap-3 rounded-2xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 p-4 text-foreground backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_24px_rgba(0,0,0,0.08)]",
    header: "flex flex-col gap-0.5",
    title: "text-sm font-semibold text-foreground",
    description: "text-xs text-foreground/65 dark:text-white/60",
    options: "flex flex-col gap-1.5",
    option:
      "flex w-full items-center gap-2 rounded-xl border border-white/55 dark:border-white/20 bg-white/35 dark:bg-white/8 px-3 py-2 text-xs font-medium text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-all hover:bg-white/55 dark:hover:bg-white/14 data-[selected=true]:border-primary/70 data-[selected=true]:bg-primary/15 data-[selected=true]:text-primary",
    footer: "flex items-center justify-end gap-2 pt-1",
  },
}

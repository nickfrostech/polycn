import type { SlotRecipe } from "../../types"

export const frostedQuestionnaireRecipe: SlotRecipe = {
  component: "questionnaire",
  style: "frosted",
  slots: {
    root: "flex w-full flex-col gap-3 rounded-2xl bg-white/55 dark:bg-neutral-900/55 p-4 text-foreground backdrop-blur-3xl backdrop-saturate-125",
    header: "flex flex-col gap-0.5",
    title: "text-sm font-semibold text-foreground",
    description: "text-xs text-muted-foreground",
    options: "flex flex-col gap-1.5",
    option:
      "flex w-full items-center gap-2 rounded-xl bg-white/55 dark:bg-white/8 px-3 py-2 text-xs font-medium text-foreground transition-all hover:bg-white/80 dark:hover:bg-white/14 data-[selected=true]:bg-primary/15 data-[selected=true]:text-primary data-[selected=true]:ring-1 data-[selected=true]:ring-primary/40",
    footer: "flex items-center justify-end gap-2 pt-1",
  },
}

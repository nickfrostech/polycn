import type { SlotRecipe } from "../../types"

export const defaultQuestionnaireRecipe: SlotRecipe = {
  component: "questionnaire",
  style: "default",
  slots: {
    root: "flex w-full flex-col gap-3 rounded-xl border bg-card p-3.5 text-card-foreground shadow-xs",
    header: "flex flex-col gap-0.5",
    title: "text-sm font-semibold text-foreground",
    description: "text-xs text-muted-foreground",
    options: "flex flex-col gap-1.5",
    option:
      "flex w-full items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted/60 data-[selected=true]:border-primary data-[selected=true]:bg-primary/10 data-[selected=true]:text-primary",
    footer: "flex items-center justify-end gap-2 pt-1",
  },
}

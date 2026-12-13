import type { SlotRecipe } from "../../types"

export const brutalQuestionnaireRecipe: SlotRecipe = {
  component: "questionnaire",
  style: "brutal",
  slots: {
    root: "flex w-full flex-col gap-3 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background p-3.5 text-foreground shadow-[4px_4px_0_var(--foreground)]",
    header: "flex flex-col gap-0.5",
    title: "text-sm font-black uppercase tracking-tight text-foreground",
    description: "text-xs font-medium text-muted-foreground",
    options: "flex flex-col gap-1.5",
    option:
      "flex w-full items-center gap-2 rounded-none border-2 border-foreground bg-background px-3 py-2 text-xs font-bold uppercase tracking-wide text-foreground transition-colors hover:bg-secondary data-[selected=true]:bg-primary data-[selected=true]:text-primary-foreground",
    footer: "flex items-center justify-end gap-2 pt-1",
  },
}

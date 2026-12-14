import type { SlotRecipe } from "../../types"

export const crystalFormRecipe: SlotRecipe = {
  component: "form",
  style: "crystal",
  slots: {
    item: "grid gap-2",
    label: "data-[error=true]:text-destructive",
    description: "text-sm text-foreground/65 dark:text-white/60",
    message: "text-sm text-destructive",
  },
}

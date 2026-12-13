import type { SlotRecipe } from "../../types"

export const brutalFormRecipe: SlotRecipe = {
  component: "form",
  style: "brutal",
  slots: {
    item: "grid gap-2",
    label: "data-[error=true]:text-destructive",
    description: "text-xs font-medium text-muted-foreground",
    message: "text-xs font-black uppercase tracking-wide text-destructive",
  },
}

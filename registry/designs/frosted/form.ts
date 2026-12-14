import type { SlotRecipe } from "../../types"

export const frostedFormRecipe: SlotRecipe = {
  component: "form",
  style: "frosted",
  slots: {
    item: "grid gap-2",
    label: "data-[error=true]:text-destructive",
    description: "text-sm text-muted-foreground",
    message: "text-sm text-destructive",
  },
}

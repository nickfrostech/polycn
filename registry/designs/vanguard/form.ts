import type { SlotRecipe } from "../../types"

export const vanguardFormRecipe: SlotRecipe = {
  component: "form",
  style: "vanguard",
  slots: {
    item: "grid gap-2",
    label: "data-[error=true]:text-destructive",
    description: "font-mono text-xs text-muted-foreground",
    message: "font-mono text-xs uppercase tracking-wider text-destructive",
  },
}

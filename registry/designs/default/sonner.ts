import type { SlotRecipe } from "../../types"

export const defaultSonnerRecipe: SlotRecipe = {
  component: "sonner",
  style: "default",
  slots: {
    toast:
      "group toast flex w-full items-center gap-3 rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg",
    title: "text-sm font-medium text-foreground",
    description: "text-xs text-muted-foreground",
    actionButton:
      "ml-auto rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground",
    cancelButton:
      "rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground",
  },
}

import type { SlotRecipe } from "../../types"

export const brutalSonnerRecipe: SlotRecipe = {
  component: "sonner",
  style: "brutal",
  slots: {
    toast:
      "group toast flex w-full items-center gap-3 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background p-4 text-foreground shadow-[4px_4px_0_var(--foreground)]",
    title: "text-xs font-black uppercase tracking-tight text-foreground",
    description: "text-xs font-medium text-muted-foreground",
    actionButton:
      "ml-auto rounded-none border-2 border-foreground bg-primary px-2.5 py-1 text-xs font-black uppercase text-primary-foreground",
    cancelButton:
      "rounded-none border-2 border-foreground bg-secondary px-2.5 py-1 text-xs font-black uppercase text-foreground",
  },
}

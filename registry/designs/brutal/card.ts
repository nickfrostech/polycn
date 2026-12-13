import type { SlotRecipe } from "../../types"

export const brutalCardRecipe: SlotRecipe = {
  component: "card",
  style: "brutal",
  slots: {
    root: "rounded-[var(--poly-brutal-radius,0px)] overflow-hidden border-2 border-foreground bg-card text-card-foreground shadow-[6px_6px_0_var(--foreground)] transition-all",
    header:
      "flex flex-col space-y-1.5 p-6 border-b-2 border-foreground bg-secondary/30",
    title: "font-black uppercase tracking-wider text-base text-foreground",
    description: "text-xs font-bold text-muted-foreground",
    content: "p-6",
    footer:
      "flex items-center p-6 pt-4 border-t-2 border-foreground bg-secondary/15",
  },
}


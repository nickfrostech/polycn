import type { SlotRecipe } from "../../types"

export const brutalEmptyRecipe: SlotRecipe = {
  component: "empty",
  style: "brutal",
  slots: {
    root: "flex min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-[var(--poly-brutal-radius,0px)] border-2 border-dashed border-foreground bg-card p-6 text-center shadow-[5px_5px_0_var(--foreground)]",
    header: "flex max-w-sm flex-col items-center gap-1.5 text-center",
    media:
      "mb-1 flex size-11 shrink-0 items-center justify-center rounded-[var(--poly-brutal-radius,0px)] bg-secondary text-foreground [&_svg]:size-5",
    title: "text-sm font-black uppercase tracking-wider text-foreground",
    description: "text-xs font-semibold text-muted-foreground leading-relaxed",
    content: "flex flex-wrap items-center justify-center gap-2",
  },
}

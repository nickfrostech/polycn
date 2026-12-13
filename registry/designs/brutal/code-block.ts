import type { SlotRecipe } from "../../types"

export const brutalCodeBlockRecipe: SlotRecipe = {
  component: "code-block",
  style: "brutal",
  slots: {
    root: "w-full overflow-hidden rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0_var(--foreground)]",
    header:
      "flex items-center justify-between border-b-2 border-foreground bg-secondary px-3 py-1.5",
    language: "font-mono text-xs font-black uppercase tracking-wider text-foreground",
    pre: "overflow-x-auto p-3 text-xs leading-relaxed",
    code: "font-mono font-medium text-foreground",
    lineNumber: "mr-4 inline-block w-4 select-none text-right font-bold text-muted-foreground",
  },
}

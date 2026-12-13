import type { SlotRecipe } from "../../types"

export const defaultCodeBlockRecipe: SlotRecipe = {
  component: "code-block",
  style: "default",
  slots: {
    root: "w-full overflow-hidden rounded-lg border bg-card text-card-foreground",
    header:
      "flex items-center justify-between border-b bg-muted/50 px-3 py-1.5",
    language: "font-mono text-xs text-muted-foreground",
    pre: "overflow-x-auto p-3 text-xs leading-relaxed",
    code: "font-mono text-foreground",
    lineNumber: "mr-4 inline-block w-4 select-none text-right text-muted-foreground/60",
  },
}

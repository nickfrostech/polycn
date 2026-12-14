import type { SlotRecipe } from "../../types"

export const frostedCodeBlockRecipe: SlotRecipe = {
  component: "code-block",
  style: "frosted",
  slots: {
    root: "w-full overflow-hidden rounded-2xl bg-white/55 dark:bg-neutral-900/55 text-foreground backdrop-blur-3xl backdrop-saturate-125",
    header:
      "flex items-center justify-between border-b border-foreground/8 bg-white/35 dark:bg-white/5 px-3.5 py-2",
    language: "font-mono text-xs text-muted-foreground",
    pre: "overflow-x-auto p-3.5 text-xs leading-relaxed",
    code: "font-mono text-foreground",
    lineNumber: "mr-4 inline-block w-4 select-none text-right text-muted-foreground/50",
  },
}

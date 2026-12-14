import type { SlotRecipe } from "../../types"

export const crystalCodeBlockRecipe: SlotRecipe = {
  component: "code-block",
  style: "crystal",
  slots: {
    root: "w-full overflow-hidden rounded-2xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 text-foreground backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_24px_rgba(0,0,0,0.08)]",
    header:
      "flex items-center justify-between border-b border-white/45 dark:border-white/15 bg-white/30 dark:bg-white/8 px-3.5 py-2",
    language: "font-mono text-xs text-foreground/70 dark:text-white/65",
    pre: "overflow-x-auto p-3.5 text-xs leading-relaxed",
    code: "font-mono text-foreground",
    lineNumber: "mr-4 inline-block w-4 select-none text-right text-foreground/45",
  },
}

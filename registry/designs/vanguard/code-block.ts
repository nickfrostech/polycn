import type { SlotRecipe } from "../../types"

export const vanguardCodeBlockRecipe: SlotRecipe = {
  component: "code-block",
  style: "vanguard",
  slots: {
    root: "w-full overflow-hidden rounded-none border border-primary/50 bg-white/95 dark:bg-neutral-950/85 text-foreground [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",
    header:
      "flex items-center justify-between border-b border-primary/35 bg-primary/10 px-3 py-1.5",
    language: "font-mono text-[11px] font-semibold uppercase tracking-widest text-primary",
    pre: "overflow-x-auto p-3 text-xs leading-relaxed",
    code: "font-mono text-foreground",
    lineNumber: "mr-4 inline-block w-4 select-none text-right text-primary/45",
  },
}

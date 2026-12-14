import type { SlotRecipe } from "../../types"

export const crystalAttachmentRecipe: SlotRecipe = {
  component: "attachment",
  style: "crystal",
  slots: {
    list: "flex flex-wrap items-center gap-2",
    root: "inline-flex items-center gap-2 rounded-xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/50 via-white/30 to-white/15 dark:from-white/14 dark:via-white/8 dark:to-white/4 px-2.5 py-1.5 text-xs backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_4px_12px_rgba(0,0,0,0.06)]",
    preview:
      "flex size-6 shrink-0 items-center justify-center rounded-lg border border-white/60 dark:border-white/20 bg-white/50 dark:bg-white/10 text-foreground",
    info: "flex min-w-0 flex-col",
    name: "max-w-36 truncate font-medium text-foreground",
    meta: "text-[11px] text-foreground/65 dark:text-white/60",
    remove:
      "ml-1 inline-flex size-5 items-center justify-center rounded-md text-foreground/60 transition-colors hover:bg-white/60 dark:hover:bg-white/14 hover:text-foreground",
  },
}

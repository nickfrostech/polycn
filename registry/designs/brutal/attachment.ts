import type { SlotRecipe } from "../../types"

export const brutalAttachmentRecipe: SlotRecipe = {
  component: "attachment",
  style: "brutal",
  slots: {
    list: "flex flex-wrap items-center gap-2",
    root: "inline-flex items-center gap-2 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background px-2.5 py-1.5 text-xs",
    preview:
      "flex size-6 shrink-0 items-center justify-center rounded-none border border-foreground bg-secondary text-foreground",
    info: "flex min-w-0 flex-col",
    name: "max-w-36 truncate font-black uppercase tracking-tight text-foreground",
    meta: "font-mono text-[10px] font-bold text-muted-foreground",
    remove:
      "ml-1 inline-flex size-5 items-center justify-center rounded-none text-foreground transition-colors hover:bg-destructive hover:text-destructive-foreground",
  },
}

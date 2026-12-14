import type { SlotRecipe } from "../../types"

export const vanguardAttachmentRecipe: SlotRecipe = {
  component: "attachment",
  style: "vanguard",
  slots: {
    list: "flex flex-wrap items-center gap-2",
    root: "inline-flex items-center gap-2 rounded-none border border-primary/45 bg-white/90 dark:bg-neutral-950/85 px-2.5 py-1.5 font-mono text-xs [clip-path:polygon(0_0,calc(100%-7px)_0,100%_7px,100%_100%,7px_100%,0_calc(100%-7px))]",
    preview:
      "flex size-6 shrink-0 items-center justify-center rounded-none border border-primary/40 bg-primary/10 text-primary",
    info: "flex min-w-0 flex-col",
    name: "max-w-36 truncate font-semibold uppercase tracking-wider text-foreground",
    meta: "text-[10px] text-primary/65",
    remove:
      "ml-1 inline-flex size-5 items-center justify-center rounded-none text-primary/70 transition-colors hover:bg-primary/20 hover:text-primary",
  },
}

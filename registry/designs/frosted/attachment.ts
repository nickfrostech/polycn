import type { SlotRecipe } from "../../types"

export const frostedAttachmentRecipe: SlotRecipe = {
  component: "attachment",
  style: "frosted",
  slots: {
    list: "flex flex-wrap items-center gap-2",
    root: "inline-flex items-center gap-2 rounded-xl bg-white/60 dark:bg-neutral-900/60 px-2.5 py-1.5 text-xs backdrop-blur-3xl backdrop-saturate-125",
    preview:
      "flex size-6 shrink-0 items-center justify-center rounded-lg bg-white/70 dark:bg-white/10 text-foreground/80",
    info: "flex min-w-0 flex-col",
    name: "max-w-36 truncate font-medium text-foreground",
    meta: "text-[11px] text-muted-foreground",
    remove:
      "ml-1 inline-flex size-5 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-white/70 dark:hover:bg-white/10 hover:text-foreground",
  },
}

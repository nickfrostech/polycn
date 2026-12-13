import type { SlotRecipe } from "../../types"

export const defaultAttachmentRecipe: SlotRecipe = {
  component: "attachment",
  style: "default",
  slots: {
    list: "flex flex-wrap items-center gap-2",
    root: "inline-flex items-center gap-2 rounded-lg border bg-card px-2.5 py-1.5 text-xs shadow-xs",
    preview:
      "flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground",
    info: "flex min-w-0 flex-col",
    name: "max-w-36 truncate font-medium text-foreground",
    meta: "text-[11px] text-muted-foreground",
    remove:
      "ml-1 inline-flex size-5 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
  },
}

import type { SlotRecipe } from "../../types"

export const defaultMessageRecipe: SlotRecipe = {
  component: "message",
  style: "default",
  slots: {
    root: "group/message flex w-full items-start gap-2.5",
    avatar:
      "flex size-7 shrink-0 items-center justify-center rounded-full border bg-muted text-xs font-medium text-foreground",
    content: "flex min-w-0 flex-1 flex-col gap-1",
    actions: "flex items-center gap-1 text-muted-foreground",
    timestamp: "text-[11px] text-muted-foreground",
  },
}

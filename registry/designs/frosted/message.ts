import type { SlotRecipe } from "../../types"

export const frostedMessageRecipe: SlotRecipe = {
  component: "message",
  style: "frosted",
  slots: {
    root: "group/message flex w-full items-start gap-2.5",
    avatar:
      "flex size-7 shrink-0 items-center justify-center rounded-full bg-white/65 dark:bg-neutral-900/65 text-xs font-medium text-foreground backdrop-blur-2xl",
    content: "flex min-w-0 flex-1 flex-col gap-1",
    actions: "flex items-center gap-1 text-muted-foreground",
    timestamp: "text-[11px] text-muted-foreground",
  },
}

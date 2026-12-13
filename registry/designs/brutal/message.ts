import type { SlotRecipe } from "../../types"

export const brutalMessageRecipe: SlotRecipe = {
  component: "message",
  style: "brutal",
  slots: {
    root: "group/message flex w-full items-start gap-2.5",
    avatar:
      "flex size-7 shrink-0 items-center justify-center rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-secondary text-xs font-black uppercase text-foreground",
    content: "flex min-w-0 flex-1 flex-col gap-1",
    actions: "flex items-center gap-1 text-foreground",
    timestamp: "font-mono text-[10px] font-bold uppercase text-muted-foreground",
  },
}

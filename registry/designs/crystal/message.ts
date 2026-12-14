import type { SlotRecipe } from "../../types"

export const crystalMessageRecipe: SlotRecipe = {
  component: "message",
  style: "crystal",
  slots: {
    root: "group/message flex w-full items-start gap-2.5",
    avatar:
      "flex size-7 shrink-0 items-center justify-center rounded-full border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/55 to-white/20 dark:from-white/16 dark:to-white/6 text-xs font-medium text-foreground backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]",
    content: "flex min-w-0 flex-1 flex-col gap-1",
    actions: "flex items-center gap-1 text-foreground/65",
    timestamp: "text-[11px] text-foreground/60 dark:text-white/55",
  },
}

import type { SlotRecipe } from "../../types"

export const crystalMessageScrollerRecipe: SlotRecipe = {
  component: "message-scroller",
  style: "crystal",
  slots: {
    root: "relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/40 via-white/20 to-white/10 dark:from-white/10 dark:via-white/5 dark:to-white/3 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_24px_rgba(0,0,0,0.08)]",
    viewport: "size-full overflow-y-auto p-3",
    content: "flex flex-col gap-2.5",
    scrollButton:
      "absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full shadow-lg",
  },
}

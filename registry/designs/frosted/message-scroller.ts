import type { SlotRecipe } from "../../types"

export const frostedMessageScrollerRecipe: SlotRecipe = {
  component: "message-scroller",
  style: "frosted",
  slots: {
    root: "relative flex w-full flex-col overflow-hidden rounded-2xl bg-white/45 dark:bg-neutral-900/45 backdrop-blur-3xl backdrop-saturate-125",
    viewport: "size-full overflow-y-auto p-3",
    content: "flex flex-col gap-2.5",
    scrollButton:
      "absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full shadow-lg",
  },
}

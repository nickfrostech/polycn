import type { SlotRecipe } from "../../types"

export const brutalMessageScrollerRecipe: SlotRecipe = {
  component: "message-scroller",
  style: "brutal",
  slots: {
    root: "relative flex w-full flex-col overflow-hidden rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background shadow-[4px_4px_0_var(--foreground)]",
    viewport: "size-full overflow-y-auto p-3",
    content: "flex flex-col gap-2.5",
    scrollButton:
      "absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-[var(--poly-brutal-radius,0px)]",
  },
}

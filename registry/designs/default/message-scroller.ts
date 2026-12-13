import type { SlotRecipe } from "../../types"

export const defaultMessageScrollerRecipe: SlotRecipe = {
  component: "message-scroller",
  style: "default",
  slots: {
    root: "relative flex w-full flex-col overflow-hidden rounded-lg border bg-background",
    viewport: "size-full overflow-y-auto p-3",
    content: "flex flex-col gap-2.5",
    scrollButton:
      "absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full shadow-md",
  },
}

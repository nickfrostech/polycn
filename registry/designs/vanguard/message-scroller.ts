import type { SlotRecipe } from "../../types"

export const vanguardMessageScrollerRecipe: SlotRecipe = {
  component: "message-scroller",
  style: "vanguard",
  slots: {
    root: "relative flex w-full flex-col overflow-hidden rounded-none border border-primary/45 bg-white/90 dark:bg-neutral-950/85 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",
    viewport: "size-full overflow-y-auto p-3",
    content: "flex flex-col gap-2.5",
    scrollButton: "absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-none",
  },
}

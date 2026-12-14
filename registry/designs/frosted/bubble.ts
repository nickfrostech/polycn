import type { SlotRecipe } from "../../types"

export const frostedBubbleRecipe: SlotRecipe = {
  component: "bubble",
  style: "frosted",
  slots: {
    base: "w-fit max-w-full rounded-2xl border border-transparent px-3.5 py-2 text-sm leading-relaxed backdrop-blur-3xl",
    user: "bg-primary/90 text-primary-foreground rounded-br-sm",
    assistant:
      "bg-white/65 dark:bg-neutral-900/65 text-foreground rounded-bl-sm",
    system:
      "bg-white/35 dark:bg-neutral-900/35 text-xs text-muted-foreground",
  },
}

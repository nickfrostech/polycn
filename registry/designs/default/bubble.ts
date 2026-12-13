import type { SlotRecipe } from "../../types"

export const defaultBubbleRecipe: SlotRecipe = {
  component: "bubble",
  style: "default",
  slots: {
    base: "w-fit max-w-full rounded-2xl border px-3.5 py-2 text-sm leading-relaxed",
    user: "border-primary bg-primary text-primary-foreground rounded-br-sm",
    assistant: "border-border bg-muted/60 text-foreground rounded-bl-sm",
    system: "border-dashed border-border bg-transparent text-xs text-muted-foreground",
  },
}

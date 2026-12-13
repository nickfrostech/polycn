import type { SlotRecipe } from "../../types"

export const defaultProgressRecipe: SlotRecipe = {
  component: "progress",
  style: "default",
  slots: {
    root: "flex w-full flex-wrap gap-3",
    track:
      "relative flex h-1.5 w-full items-center overflow-x-hidden rounded-full bg-muted",
    indicator: "h-full bg-primary transition-all",
    label: "text-sm font-medium",
    value: "ml-auto text-sm text-muted-foreground tabular-nums",
  },
}

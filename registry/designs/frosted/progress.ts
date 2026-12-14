import type { SlotRecipe } from "../../types"

export const frostedProgressRecipe: SlotRecipe = {
  component: "progress",
  style: "frosted",
  slots: {
    root: "flex w-full flex-col gap-1.5",
    track:
      "relative h-2.5 w-full overflow-hidden rounded-full bg-white/50 dark:bg-white/10 backdrop-blur-2xl",
    indicator: "h-full rounded-full bg-primary/85 transition-all duration-300",
    label: "text-xs font-medium text-foreground/85",
    value: "text-xs text-foreground/65 tabular-nums",
  },
}

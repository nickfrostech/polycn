import type { SlotRecipe } from "../../types"

export const crystalProgressRecipe: SlotRecipe = {
  component: "progress",
  style: "crystal",
  slots: {
    root: "flex w-full flex-col gap-1.5",
    track:
      "relative h-2.5 w-full overflow-hidden rounded-full border border-white/65 dark:border-white/20 bg-white/30 dark:bg-white/8 backdrop-blur-xl shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)]",
    indicator:
      "h-full rounded-full bg-gradient-to-r from-primary/75 via-primary to-primary/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_0_12px_color-mix(in_oklch,var(--primary),transparent_55%)] transition-all duration-300",
    label: "text-xs font-semibold text-foreground dark:text-white",
    value: "text-xs font-medium text-foreground/75 dark:text-white/75 tabular-nums",
  },
}

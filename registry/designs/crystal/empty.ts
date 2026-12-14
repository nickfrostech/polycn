import type { SlotRecipe } from "../../types"

export const crystalEmptyRecipe: SlotRecipe = {
  component: "empty",
  style: "crystal",
  slots: {
    root: "flex min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-2xl border border-white/65 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/12 dark:from-white/14 dark:via-white/8 dark:to-white/4 backdrop-blur-xl backdrop-saturate-150 p-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_12px_36px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_16px_40px_rgba(0,0,0,0.45)]",
    header: "flex max-w-sm flex-col items-center gap-1.5 text-center",
    media:
      "mb-1 flex size-11 shrink-0 items-center justify-center rounded-2xl border border-white/70 dark:border-white/25 bg-gradient-to-br from-white/55 to-white/20 dark:from-white/18 dark:to-white/6 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] [&_svg]:size-5",
    title: "text-sm font-bold tracking-tight text-foreground dark:text-white",
    description: "text-xs text-foreground/75 dark:text-white/75 leading-relaxed",
    content: "flex flex-wrap items-center justify-center gap-2",
  },
}

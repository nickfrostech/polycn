import type { SlotRecipe } from "../../types"

export const crystalAlertRecipe: SlotRecipe = {
  component: "alert",
  style: "crystal",
  slots: {
    root: "relative w-full rounded-2xl border px-4 py-3.5 text-sm backdrop-blur-xl backdrop-saturate-150 grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current transition-all",
    default:
      "border-white/65 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/12 dark:from-white/14 dark:via-white/8 dark:to-white/4 text-foreground dark:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_8px_28px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_32px_rgba(0,0,0,0.4)]",
    destructive:
      "border-destructive/50 dark:border-destructive/45 bg-gradient-to-br from-destructive/25 via-destructive/15 to-destructive/8 dark:from-destructive/30 dark:via-destructive/18 dark:to-destructive/8 text-destructive dark:text-red-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_24px_rgba(0,0,0,0.08)] [&>svg]:text-destructive dark:[&>svg]:text-red-300",
    title: "col-start-2 line-clamp-1 min-h-4 font-bold tracking-tight",
    description:
      "col-start-2 grid justify-items-start gap-1 text-xs text-foreground/75 dark:text-white/75 [&_p]:leading-relaxed",
  },
}

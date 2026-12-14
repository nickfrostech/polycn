import type { SlotRecipe } from "../../types"

export const frostedAlertRecipe: SlotRecipe = {
  component: "alert",
  style: "frosted",
  slots: {
    root: "relative w-full rounded-2xl px-4 py-3.5 text-sm backdrop-blur-3xl backdrop-saturate-125 grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current transition-all",
    default:
      "bg-white/55 dark:bg-neutral-900/55 text-foreground shadow-[0_8px_24px_rgba(0,0,0,0.05)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.35)]",
    destructive:
      "bg-destructive/15 dark:bg-destructive/20 text-destructive [&>svg]:text-destructive",
    title: "col-start-2 line-clamp-1 min-h-4 font-semibold tracking-tight",
    description:
      "col-start-2 grid justify-items-start gap-1 text-xs text-foreground/70 dark:text-foreground/75 [&_p]:leading-relaxed",
  },
}

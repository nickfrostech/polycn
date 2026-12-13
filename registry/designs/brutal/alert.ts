import type { SlotRecipe } from "../../types"

export const brutalAlertRecipe: SlotRecipe = {
  component: "alert",
  style: "brutal",
  slots: {
    root: "relative w-full rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground px-4 py-3 text-sm shadow-[4px_4px_0_var(--foreground)] grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
    default: "bg-card text-foreground",
    destructive:
      "bg-destructive text-destructive-foreground [&>svg]:text-destructive-foreground",
    title: "col-start-2 line-clamp-1 min-h-4 font-black uppercase tracking-wide",
    description:
      "col-start-2 grid justify-items-start gap-1 text-xs font-semibold opacity-90 [&_p]:leading-relaxed",
  },
}

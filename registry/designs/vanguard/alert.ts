import type { SlotRecipe } from "../../types"

export const vanguardAlertRecipe: SlotRecipe = {
  component: "alert",
  style: "vanguard",
  slots: {
    root: "relative w-full rounded-none border px-4 py-3 text-sm font-mono [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))] grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
    default:
      "border-primary/60 bg-white/95 dark:bg-neutral-950/90 text-foreground shadow-[inset_0_0_16px_color-mix(in_oklch,var(--primary),transparent_85%)] [&>svg]:text-primary",
    destructive:
      "border-destructive/70 bg-destructive/10 dark:bg-destructive/15 text-destructive shadow-[inset_0_0_16px_color-mix(in_oklch,var(--destructive),transparent_80%)] [&>svg]:text-destructive",
    title:
      "col-start-2 line-clamp-1 min-h-4 font-bold uppercase tracking-widest text-xs text-primary",
    description:
      "col-start-2 grid justify-items-start gap-1 text-xs text-foreground/75 dark:text-primary/75 [&_p]:leading-relaxed",
  },
}

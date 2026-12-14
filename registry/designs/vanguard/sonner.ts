import type { SlotRecipe } from "../../types"

export const vanguardSonnerRecipe: SlotRecipe = {
  component: "sonner",
  style: "vanguard",
  slots: {
    toast:
      "group toast flex w-full items-center gap-3 rounded-none border border-primary/55 bg-white/95 dark:bg-neutral-950/95 p-4 font-mono text-foreground [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))] shadow-[0_0_20px_color-mix(in_oklch,var(--primary),transparent_75%)]",
    title: "font-mono text-xs font-semibold uppercase tracking-wider text-foreground",
    description: "font-mono text-xs text-muted-foreground",
    actionButton:
      "ml-auto rounded-none bg-primary px-2.5 py-1 font-mono text-xs uppercase text-primary-foreground",
    cancelButton:
      "rounded-none border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-xs uppercase text-primary",
  },
}

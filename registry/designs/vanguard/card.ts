import type { SlotRecipe } from "../../types"

export const vanguardCardRecipe: SlotRecipe = {
  component: "card",
  style: "vanguard",
  slots: {
    root: "relative rounded-none border-2 border-primary/60 bg-white dark:bg-neutral-950/90 text-foreground dark:text-card-foreground [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,14px_100%,0_calc(100%-14px))] shadow-sm dark:shadow-[inset_0_0_20px_color-mix(in_oklch,var(--primary),transparent_85%)] font-mono transition-all",
    header:
      "flex flex-col space-y-1.5 p-6 border-b border-primary/20 bg-primary/5 dark:bg-primary/10",
    title:
      "font-mono uppercase font-bold tracking-widest text-sm text-primary flex items-center gap-2",
    description:
      "text-xs text-neutral-600 dark:text-primary/70 tracking-wide font-mono",
    content: "p-6",
    footer:
      "flex items-center p-6 pt-4 border-t border-primary/20 bg-primary/5 dark:bg-primary/5",
  },
}


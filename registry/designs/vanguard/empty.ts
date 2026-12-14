import type { SlotRecipe } from "../../types"

export const vanguardEmptyRecipe: SlotRecipe = {
  component: "empty",
  style: "vanguard",
  slots: {
    root: "flex min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-none border border-dashed border-primary/50 bg-white/90 dark:bg-neutral-950/90 p-6 text-center font-mono [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,14px_100%,0_calc(100%-14px))] shadow-[inset_0_0_24px_color-mix(in_oklch,var(--primary),transparent_88%)]",
    header: "flex max-w-sm flex-col items-center gap-1.5 text-center",
    media:
      "mb-1 flex size-11 shrink-0 items-center justify-center rounded-none bg-primary/10 text-primary [&_svg]:size-5",
    title: "text-xs font-bold uppercase tracking-widest text-primary",
    description:
      "text-xs text-neutral-600 dark:text-primary/70 leading-relaxed",
    content: "flex flex-wrap items-center justify-center gap-2",
  },
}

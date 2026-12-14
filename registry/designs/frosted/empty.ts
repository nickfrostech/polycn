import type { SlotRecipe } from "../../types"

export const frostedEmptyRecipe: SlotRecipe = {
  component: "empty",
  style: "frosted",
  slots: {
    root: "flex min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-2xl bg-white/50 dark:bg-neutral-900/50 backdrop-blur-3xl backdrop-saturate-125 p-6 text-center shadow-[0_8px_30px_rgba(0,0,0,0.05)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.35)]",
    header: "flex max-w-sm flex-col items-center gap-1.5 text-center",
    media:
      "mb-1 flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white/60 dark:bg-white/10 text-primary [&_svg]:size-5",
    title: "text-sm font-semibold tracking-tight text-foreground",
    description: "text-xs text-foreground/70 leading-relaxed",
    content: "flex flex-wrap items-center justify-center gap-2",
  },
}

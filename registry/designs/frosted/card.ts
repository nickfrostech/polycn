import type { SlotRecipe } from "../../types"

export const frostedCardRecipe: SlotRecipe = {
  component: "card",
  style: "frosted",
  slots: {
    root: "rounded-2xl bg-white/55 dark:bg-neutral-900/55 backdrop-blur-3xl backdrop-saturate-125 text-card-foreground shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)] transition-all",
    header: "flex flex-col space-y-1.5 p-6",
    title: "font-semibold leading-none tracking-tight text-base text-foreground",
    description: "text-xs text-muted-foreground",
    content: "p-6 pt-0",
    footer:
      "flex items-center p-6 pt-4 bg-neutral-900/[0.03] dark:bg-white/[0.03] rounded-b-2xl",
  },
}

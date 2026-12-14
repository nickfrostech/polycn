import type { SlotRecipe } from "../../types"

export const frostedRadioGroupRecipe: SlotRecipe = {
  component: "radio-group",
  style: "frosted",
  slots: {
    root: "grid w-full gap-3",
    item: "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-transparent bg-white/60 dark:bg-white/12 backdrop-blur-2xl outline-none transition-all hover:bg-white/75 dark:hover:bg-white/18 focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-45 data-[checked]:bg-primary/85 data-[checked]:text-primary-foreground",
    indicator: "flex size-full items-center justify-center",
    dot: "size-2 rounded-full bg-primary-foreground",
  },
}

import type { SlotRecipe } from "../../types"

export const defaultRadioGroupRecipe: SlotRecipe = {
  component: "radio-group",
  style: "default",
  slots: {
    root: "grid w-full gap-3",
    item: "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-input bg-background outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-[checked]:border-primary data-[checked]:bg-primary data-[checked]:text-primary-foreground dark:data-[checked]:bg-primary",
    indicator: "flex size-full items-center justify-center",
    dot: "size-2 rounded-full bg-primary-foreground",
  },
}

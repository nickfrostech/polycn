import type { SlotRecipe } from "../../types"

export const crystalPaginationRecipe: SlotRecipe = {
  component: "pagination",
  style: "crystal",
  slots: {
    root: "mx-auto flex w-full justify-center",
    content: "flex items-center gap-1.5",
    link: "",
    previous: "pl-2.5!",
    next: "pr-2.5!",
    ellipsis:
      "flex size-9 items-center justify-center text-foreground/65 dark:text-white/65 [&_svg:not([class*='size-'])]:size-4",
  },
}

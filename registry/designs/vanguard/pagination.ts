import type { SlotRecipe } from "../../types"

export const vanguardPaginationRecipe: SlotRecipe = {
  component: "pagination",
  style: "vanguard",
  slots: {
    root: "mx-auto flex w-full justify-center",
    content: "flex items-center gap-1",
    link: "",
    previous: "pl-2!",
    next: "pr-2!",
    ellipsis:
      "flex size-8 items-center justify-center font-mono text-primary/70 [&_svg:not([class*='size-'])]:size-4",
  },
}

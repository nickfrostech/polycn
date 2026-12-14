import type { SlotRecipe } from "../../types"

export const frostedPaginationRecipe: SlotRecipe = {
  component: "pagination",
  style: "frosted",
  slots: {
    root: "mx-auto flex w-full justify-center",
    content: "flex items-center gap-1.5",
    link: "",
    previous: "pl-2.5!",
    next: "pr-2.5!",
    ellipsis:
      "flex size-9 items-center justify-center text-muted-foreground [&_svg:not([class*='size-'])]:size-4",
  },
}

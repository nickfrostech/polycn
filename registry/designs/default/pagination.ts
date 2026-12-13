import type { SlotRecipe } from "../../types"

export const defaultPaginationRecipe: SlotRecipe = {
  component: "pagination",
  style: "default",
  slots: {
    root: "mx-auto flex w-full justify-center",
    content: "flex items-center gap-1",
    link: "",
    previous: "pl-2!",
    next: "pr-2!",
    ellipsis:
      "flex size-9 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
  },
}

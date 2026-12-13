import type { SlotRecipe } from "../../types"

export const brutalPaginationRecipe: SlotRecipe = {
  component: "pagination",
  style: "brutal",
  slots: {
    root: "mx-auto flex w-full justify-center",
    content: "flex items-center gap-1.5",
    link: "",
    previous: "pl-2!",
    next: "pr-2!",
    ellipsis:
      "flex size-8 items-center justify-center font-black text-foreground [&_svg:not([class*='size-'])]:size-4",
  },
}

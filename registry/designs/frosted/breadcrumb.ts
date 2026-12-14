import type { SlotRecipe } from "../../types"

export const frostedBreadcrumbRecipe: SlotRecipe = {
  component: "breadcrumb",
  style: "frosted",
  slots: {
    root: "",
    list: "flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-foreground/65 sm:gap-2.5",
    item: "inline-flex items-center gap-1.5",
    link: "transition-colors hover:text-foreground",
    page: "font-semibold text-foreground",
    separator: "text-foreground/35 [&>svg]:size-3.5",
    ellipsis: "flex size-5 items-center justify-center [&>svg]:size-4",
  },
}

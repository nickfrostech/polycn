import type { SlotRecipe } from "../../types"

export const defaultBreadcrumbRecipe: SlotRecipe = {
  component: "breadcrumb",
  style: "default",
  slots: {
    root: "",
    list: "flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground sm:gap-2.5",
    item: "inline-flex items-center gap-1.5",
    link: "transition-colors hover:text-foreground",
    page: "font-normal text-foreground",
    separator: "[&>svg]:size-3.5",
    ellipsis: "flex size-5 items-center justify-center [&>svg]:size-4",
  },
}

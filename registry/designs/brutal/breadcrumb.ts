import type { SlotRecipe } from "../../types"

export const brutalBreadcrumbRecipe: SlotRecipe = {
  component: "breadcrumb",
  style: "brutal",
  slots: {
    root: "",
    list: "flex flex-wrap items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground sm:gap-2",
    item: "inline-flex items-center gap-1.5",
    link: "transition-colors hover:text-foreground hover:underline",
    page: "font-black text-foreground",
    separator: "text-foreground [&>svg]:size-3.5 [&>svg]:stroke-[2.5]",
    ellipsis: "flex size-5 items-center justify-center [&>svg]:size-4",
  },
}

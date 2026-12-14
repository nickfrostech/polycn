import type { SlotRecipe } from "../../types"

export const crystalBreadcrumbRecipe: SlotRecipe = {
  component: "breadcrumb",
  style: "crystal",
  slots: {
    root: "",
    list: "flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-foreground/70 dark:text-white/70 sm:gap-2.5",
    item: "inline-flex items-center gap-1.5",
    link: "transition-colors hover:text-foreground dark:hover:text-white",
    page: "font-semibold text-foreground dark:text-white",
    separator: "text-foreground/40 dark:text-white/40 [&>svg]:size-3.5",
    ellipsis: "flex size-5 items-center justify-center [&>svg]:size-4",
  },
}

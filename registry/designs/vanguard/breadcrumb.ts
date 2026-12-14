import type { SlotRecipe } from "../../types"

export const vanguardBreadcrumbRecipe: SlotRecipe = {
  component: "breadcrumb",
  style: "vanguard",
  slots: {
    root: "",
    list: "flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-foreground/60 dark:text-primary/60 sm:gap-2",
    item: "inline-flex items-center gap-1.5",
    link: "transition-colors hover:text-primary",
    page: "font-bold text-primary",
    separator: "text-primary/50 [&>svg]:size-3.5",
    ellipsis: "flex size-5 items-center justify-center [&>svg]:size-4",
  },
}

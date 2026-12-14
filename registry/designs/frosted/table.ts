import type { SlotRecipe } from "../../types"

export const frostedTableRecipe: SlotRecipe = {
  component: "table",
  style: "frosted",
  slots: {
    container:
      "relative w-full overflow-x-auto rounded-2xl bg-white/50 dark:bg-neutral-900/50 backdrop-blur-3xl backdrop-saturate-125",
    table: "w-full caption-bottom text-sm",
    header: "[&_tr]:border-b [&_tr]:border-foreground/10",
    body: "[&_tr:last-child]:border-0",
    footer:
      "border-t border-foreground/10 bg-white/40 dark:bg-neutral-900/40 font-medium [&>tr]:last:border-b-0",
    row: "border-b border-foreground/8 transition-colors hover:bg-white/55 dark:hover:bg-white/6 has-aria-expanded:bg-white/55 data-[state=selected]:bg-primary/12",
    head: "h-10 px-3 text-left align-middle text-xs font-semibold uppercase tracking-wider whitespace-nowrap text-foreground/75 [&:has([role=checkbox])]:pr-0",
    cell: "px-3 py-2.5 align-middle whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
    caption: "my-3 text-xs text-muted-foreground",
  },
}

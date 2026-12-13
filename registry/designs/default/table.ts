import type { SlotRecipe } from "../../types"

export const defaultTableRecipe: SlotRecipe = {
  component: "table",
  style: "default",
  slots: {
    container: "relative w-full overflow-x-auto",
    table: "w-full caption-bottom text-sm",
    header: "[&_tr]:border-b",
    body: "[&_tr:last-child]:border-0",
    footer: "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
    row: "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
    head: "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
    cell: "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
    caption: "mt-4 text-sm text-muted-foreground",
  },
}

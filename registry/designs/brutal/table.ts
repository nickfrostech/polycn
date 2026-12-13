import type { SlotRecipe } from "../../types"

export const brutalTableRecipe: SlotRecipe = {
  component: "table",
  style: "brutal",
  slots: {
    container:
      "relative w-full overflow-x-auto rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background shadow-[4px_4px_0_var(--foreground)]",
    table: "w-full caption-bottom text-sm",
    header: "bg-secondary [&_tr]:border-b-2 [&_tr]:border-foreground",
    body: "[&_tr:last-child]:border-0",
    footer:
      "border-t-2 border-foreground bg-secondary/50 font-black uppercase [&>tr]:last:border-b-0",
    row: "border-b border-foreground/30 transition-colors hover:bg-secondary/35 has-aria-expanded:bg-secondary/35 data-[state=selected]:bg-primary/20",
    head: "h-10 px-3 text-left align-middle text-xs font-black uppercase tracking-wider whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
    cell: "px-3 py-2.5 align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
    caption: "my-3 text-xs font-bold uppercase tracking-wide text-muted-foreground",
  },
}

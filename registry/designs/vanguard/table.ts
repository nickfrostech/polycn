import type { SlotRecipe } from "../../types"

export const vanguardTableRecipe: SlotRecipe = {
  component: "table",
  style: "vanguard",
  slots: {
    container:
      "relative w-full overflow-x-auto rounded-none border border-primary/45 bg-white/90 dark:bg-neutral-950/80 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",
    table: "w-full caption-bottom font-mono text-xs",
    header: "bg-primary/10 [&_tr]:border-b [&_tr]:border-primary/40",
    body: "[&_tr:last-child]:border-0",
    footer:
      "border-t border-primary/40 bg-primary/10 font-semibold uppercase [&>tr]:last:border-b-0",
    row: "border-b border-primary/20 transition-colors hover:bg-primary/10 has-aria-expanded:bg-primary/10 data-[state=selected]:bg-primary/20",
    head: "h-9 px-3 text-left align-middle text-[11px] font-semibold uppercase tracking-widest whitespace-nowrap text-primary [&:has([role=checkbox])]:pr-0",
    cell: "px-3 py-2 align-middle whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
    caption:
      "my-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground",
  },
}

import type { SlotRecipe } from "../../types"

export const crystalTableRecipe: SlotRecipe = {
  component: "table",
  style: "crystal",
  slots: {
    container:
      "relative w-full overflow-x-auto rounded-2xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_24px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_28px_rgba(0,0,0,0.35)]",
    table: "w-full caption-bottom text-sm",
    header: "[&_tr]:border-b [&_tr]:border-white/45 dark:[&_tr]:border-white/15",
    body: "[&_tr:last-child]:border-0",
    footer:
      "border-t border-white/45 dark:border-white/15 bg-white/25 dark:bg-white/6 font-medium [&>tr]:last:border-b-0",
    row: "border-b border-white/30 dark:border-white/10 transition-colors hover:bg-white/35 dark:hover:bg-white/10 has-aria-expanded:bg-white/35 data-[state=selected]:bg-primary/15",
    head: "h-10 px-3 text-left align-middle text-xs font-semibold uppercase tracking-wider whitespace-nowrap text-foreground/80 [&:has([role=checkbox])]:pr-0",
    cell: "px-3 py-2.5 align-middle whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
    caption: "my-3 text-xs text-foreground/65 dark:text-white/60",
  },
}

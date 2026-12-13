import type { SlotRecipe } from "../../types"

export const brutalInputGroupRecipe: SlotRecipe = {
  component: "input-group",
  style: "brutal",
  slots: {
    root: "group/input-group relative flex h-9 w-full min-w-0 items-center rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background shadow-[3px_3px_0_var(--foreground)] transition-all outline-none has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto has-[[data-slot=input-group-control]:focus-visible]:-translate-x-0.5 has-[[data-slot=input-group-control]:focus-visible]:-translate-y-0.5 has-[[data-slot=input-group-control]:focus-visible]:shadow-[5px_5px_0_var(--foreground)] has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:shadow-[3px_3px_0_var(--destructive)] has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
    addon:
      "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-bold text-foreground/80 select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-none [&>svg:not([class*='size-'])]:size-4",
    button:
      "flex items-center gap-2 rounded-none text-xs font-bold shadow-none hover:translate-x-0 hover:translate-y-0 hover:shadow-none",
    text: "flex items-center gap-2 text-sm font-bold text-foreground/80 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
    input:
      "flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:translate-x-0 focus-visible:translate-y-0 focus-visible:bg-transparent focus-visible:shadow-none focus-visible:ring-0 aria-invalid:shadow-none aria-invalid:ring-0 dark:bg-transparent",
    textarea:
      "flex-1 resize-none rounded-none border-0 bg-transparent py-2 shadow-none ring-0 focus-visible:translate-x-0 focus-visible:translate-y-0 focus-visible:bg-transparent focus-visible:shadow-none focus-visible:ring-0 aria-invalid:shadow-none aria-invalid:ring-0 dark:bg-transparent",
  },
}

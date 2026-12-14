import type { SlotRecipe } from "../../types"

export const crystalInputGroupRecipe: SlotRecipe = {
  component: "input-group",
  style: "crystal",
  slots: {
    root: "group/input-group relative flex h-9 w-full min-w-0 items-center rounded-xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/40 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_4px_14px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_16px_rgba(0,0,0,0.3)] transition-all outline-none hover:border-white/80 dark:hover:border-white/35 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto has-[[data-slot=input-group-control]:focus-visible]:border-primary/70 has-[[data-slot=input-group-control]:focus-visible]:from-white/55 has-[[data-slot=input-group-control]:focus-visible]:to-white/25 dark:has-[[data-slot=input-group-control]:focus-visible]:from-white/18 dark:has-[[data-slot=input-group-control]:focus-visible]:to-white/8 has-[[data-slot=input-group-control]:focus-visible]:ring-3 has-[[data-slot=input-group-control]:focus-visible]:ring-primary/25 has-[[data-slot][aria-invalid=true]]:border-destructive/70 has-[[data-slot][aria-invalid=true]]:ring-3 has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
    addon:
      "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-foreground/65 dark:text-white/65 select-none group-data-[disabled=true]/input-group:opacity-40 [&>kbd]:rounded-md [&>svg:not([class*='size-'])]:size-4",
    button: "flex items-center gap-2 text-sm shadow-none",
    text: "flex items-center gap-2 text-sm text-foreground/65 dark:text-white/65 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
    input:
      "flex-1 rounded-none border-0 bg-none bg-transparent backdrop-blur-none shadow-none ring-0 hover:border-0 focus-visible:border-0 focus-visible:bg-none focus-visible:ring-0 aria-invalid:ring-0 dark:bg-none dark:bg-transparent dark:shadow-none",
    textarea:
      "flex-1 resize-none rounded-none border-0 bg-none bg-transparent py-2 backdrop-blur-none shadow-none ring-0 hover:border-0 focus-visible:border-0 focus-visible:bg-none focus-visible:ring-0 aria-invalid:ring-0 dark:bg-none dark:bg-transparent dark:shadow-none",
  },
}

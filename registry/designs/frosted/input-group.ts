import type { SlotRecipe } from "../../types"

export const frostedInputGroupRecipe: SlotRecipe = {
  component: "input-group",
  style: "frosted",
  slots: {
    root: "group/input-group relative flex h-9 w-full min-w-0 items-center rounded-xl border border-transparent bg-white/55 dark:bg-neutral-900/55 backdrop-blur-3xl backdrop-saturate-125 transition-all outline-none hover:bg-white/70 dark:hover:bg-neutral-900/70 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto has-[[data-slot=input-group-control]:focus-visible]:bg-white/80 dark:has-[[data-slot=input-group-control]:focus-visible]:bg-neutral-900/80 has-[[data-slot=input-group-control]:focus-visible]:ring-2 has-[[data-slot=input-group-control]:focus-visible]:ring-primary/40 has-[[data-slot][aria-invalid=true]]:ring-2 has-[[data-slot][aria-invalid=true]]:ring-destructive/40 has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
    addon:
      "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-45 [&>kbd]:rounded-md [&>svg:not([class*='size-'])]:size-4",
    button: "flex items-center gap-2 text-sm shadow-none",
    text: "flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
    input:
      "flex-1 rounded-none border-0 bg-transparent backdrop-blur-none shadow-none ring-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent dark:hover:bg-transparent dark:focus-visible:bg-transparent",
    textarea:
      "flex-1 resize-none rounded-none border-0 bg-transparent py-2 backdrop-blur-none shadow-none ring-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent dark:hover:bg-transparent dark:focus-visible:bg-transparent",
  },
}

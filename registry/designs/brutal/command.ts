import type { SlotRecipe } from "../../types"

export const brutalCommandRecipe: SlotRecipe = {
  component: "command",
  style: "brutal",
  slots: {
    root: "flex size-full flex-col overflow-hidden rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background p-1 text-foreground shadow-[4px_4px_0_var(--foreground)]",
    inputGroup:
      "h-8! rounded-none! border-0! border-b-2! border-foreground! shadow-none! focus-within:translate-x-0! focus-within:translate-y-0! *:data-[slot=input-group-addon]:pl-2!",
    input:
      "w-full text-xs font-bold uppercase tracking-wide outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
    list: "max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
    empty: "py-6 text-center text-xs font-black uppercase text-muted-foreground",
    group:
      "overflow-hidden p-1 text-foreground **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-[10px] **:[[cmdk-group-heading]]:font-black **:[[cmdk-group-heading]]:uppercase **:[[cmdk-group-heading]]:tracking-widest **:[[cmdk-group-heading]]:text-muted-foreground",
    separator: "-mx-1 h-0.5 w-auto bg-foreground",
    item: "group/command-item relative flex cursor-default items-center gap-2 rounded-none px-2 py-1.5 text-xs font-bold uppercase tracking-wide outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-primary data-[selected=true]:text-primary-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    shortcut:
      "ml-auto text-[10px] font-black tracking-widest text-muted-foreground group-data-[selected=true]/command-item:text-primary-foreground",
  },
}

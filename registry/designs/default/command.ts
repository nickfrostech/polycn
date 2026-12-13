import type { SlotRecipe } from "../../types"

export const defaultCommandRecipe: SlotRecipe = {
  component: "command",
  style: "default",
  slots: {
    root: "flex size-full flex-col overflow-hidden rounded-xl border bg-popover p-1 text-popover-foreground",
    inputGroup:
      "h-8! rounded-lg! border-input/30 bg-input/30 shadow-none! *:data-[slot=input-group-addon]:pl-2!",
    input:
      "w-full text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
    list: "max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
    empty: "py-6 text-center text-sm",
    group:
      "overflow-hidden p-1 text-foreground **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground",
    separator: "-mx-1 h-px w-auto bg-border",
    item: "group/command-item relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-muted data-[selected=true]:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    shortcut:
      "ml-auto text-xs tracking-widest text-muted-foreground group-data-[selected=true]/command-item:text-foreground",
  },
}

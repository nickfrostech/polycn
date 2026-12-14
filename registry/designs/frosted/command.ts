import type { SlotRecipe } from "../../types"

export const frostedCommandRecipe: SlotRecipe = {
  component: "command",
  style: "frosted",
  slots: {
    root: "flex size-full flex-col overflow-hidden rounded-2xl border border-transparent bg-white/60 dark:bg-neutral-900/60 p-1.5 text-foreground backdrop-blur-3xl backdrop-saturate-125",
    inputGroup:
      "h-8! rounded-xl! bg-white/50! dark:bg-white/8! shadow-none! *:data-[slot=input-group-addon]:pl-2!",
    input:
      "w-full text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-45",
    list: "max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
    empty: "py-6 text-center text-sm text-muted-foreground",
    group:
      "overflow-hidden p-1 text-foreground **:[[cmdk-group-heading]]:px-2.5 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground",
    separator: "-mx-1 h-px w-auto bg-foreground/10",
    item: "group/command-item relative flex cursor-default items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-45 data-[selected=true]:bg-white/75 dark:data-[selected=true]:bg-white/12 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    shortcut:
      "ml-auto text-xs tracking-widest text-muted-foreground",
  },
}

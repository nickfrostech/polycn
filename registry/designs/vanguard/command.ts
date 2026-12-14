import type { SlotRecipe } from "../../types"

export const vanguardCommandRecipe: SlotRecipe = {
  component: "command",
  style: "vanguard",
  slots: {
    root: "flex size-full flex-col overflow-hidden rounded-none border border-primary/50 bg-white/95 dark:bg-neutral-950/90 p-1 text-foreground [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",
    inputGroup:
      "h-8! rounded-none! border-0! border-b! border-primary/35! bg-transparent! [clip-path:none]! shadow-none! *:data-[slot=input-group-addon]:pl-2!",
    input:
      "w-full font-mono text-xs tracking-wide outline-hidden disabled:cursor-not-allowed disabled:opacity-35",
    list: "max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
    empty: "py-6 text-center font-mono text-xs uppercase text-muted-foreground",
    group:
      "overflow-hidden p-1 text-foreground **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:font-mono **:[[cmdk-group-heading]]:text-[10px] **:[[cmdk-group-heading]]:font-semibold **:[[cmdk-group-heading]]:uppercase **:[[cmdk-group-heading]]:tracking-widest **:[[cmdk-group-heading]]:text-primary/70",
    separator: "-mx-1 h-px w-auto bg-primary/30",
    item: "group/command-item relative flex cursor-default items-center gap-2 rounded-none px-2 py-1.5 font-mono text-xs uppercase tracking-wider outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-35 data-[selected=true]:bg-primary/20 data-[selected=true]:text-primary [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
    shortcut:
      "ml-auto font-mono text-[10px] tracking-widest text-primary/65",
  },
}

import type { SlotRecipe } from "../../types"

export const crystalCommandRecipe: SlotRecipe = {
  component: "command",
  style: "crystal",
  slots: {
    root: "flex size-full flex-col overflow-hidden rounded-2xl border border-white/65 dark:border-white/20 bg-gradient-to-br from-white/55 via-white/35 to-white/20 dark:from-white/14 dark:via-white/8 dark:to-white/4 p-1.5 text-foreground backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_10px_28px_rgba(0,0,0,0.1)]",
    inputGroup:
      "h-8! rounded-xl! border-white/50! bg-white/35! dark:bg-white/10! shadow-none! *:data-[slot=input-group-addon]:pl-2!",
    input:
      "w-full text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-40",
    list: "max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
    empty: "py-6 text-center text-sm text-foreground/65",
    group:
      "overflow-hidden p-1 text-foreground **:[[cmdk-group-heading]]:px-2.5 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-semibold **:[[cmdk-group-heading]]:text-foreground/65",
    separator: "-mx-1 h-px w-auto bg-white/45 dark:bg-white/15",
    item: "group/command-item relative flex cursor-default items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-40 data-[selected=true]:bg-white/55 dark:data-[selected=true]:bg-white/14 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    shortcut:
      "ml-auto text-xs tracking-widest text-foreground/60 dark:text-white/55",
  },
}

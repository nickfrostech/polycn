import type { SlotRecipe } from "../../types"

export const vanguardDropdownMenuRecipe: SlotRecipe = {
  component: "dropdown-menu",
  style: "vanguard",
  slots: {
    content:
      "z-50 max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-none border border-primary/70 bg-white dark:bg-neutral-950 p-1 font-mono text-foreground [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))] shadow-[0_0_24px_color-mix(in_oklch,var(--primary),transparent_72%)] transition-all duration-100 outline-none data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    label:
      "px-2 py-1.5 text-[10px] font-bold uppercase tracking-widest text-primary/70 data-[inset]:pl-8",
    item: "group/dropdown-menu-item relative flex cursor-default items-center gap-2 rounded-none px-2 py-1.5 text-xs uppercase tracking-wider outline-hidden select-none data-[highlighted]:bg-primary/20 data-[highlighted]:text-primary focus:bg-primary/20 focus:text-primary data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:data-[highlighted]:bg-destructive/20 data-[disabled]:pointer-events-none data-[disabled]:opacity-30 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
    subTrigger:
      "flex cursor-default items-center gap-2 rounded-none px-2 py-1.5 text-xs uppercase tracking-wider outline-hidden select-none data-[highlighted]:bg-primary/20 data-[highlighted]:text-primary data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
    checkboxItem:
      "relative flex cursor-default items-center gap-2 rounded-none py-1.5 pr-8 pl-2 text-xs uppercase tracking-wider outline-hidden select-none data-[highlighted]:bg-primary/20 data-[highlighted]:text-primary data-[inset]:pl-8 data-[disabled]:pointer-events-none data-[disabled]:opacity-30 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
    separator: "-mx-1 my-1 h-px bg-primary/30",
    shortcut: "ml-auto text-[10px] tracking-widest text-primary/60",
  },
}

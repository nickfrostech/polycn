import type { SlotRecipe } from "../../types"

export const brutalDropdownMenuRecipe: SlotRecipe = {
  component: "dropdown-menu",
  style: "brutal",
  slots: {
    content:
      "z-50 max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-card p-1 text-foreground shadow-[5px_5px_0_var(--foreground)] transition-all duration-100 outline-none data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    label:
      "px-2 py-1.5 text-[11px] font-black uppercase tracking-wider text-muted-foreground data-[inset]:pl-8",
    item: "group/dropdown-menu-item relative flex cursor-default items-center gap-2 rounded-[var(--poly-brutal-radius,0px)] px-2 py-1.5 text-xs font-bold outline-hidden select-none data-[highlighted]:bg-primary data-[highlighted]:text-primary-foreground focus:bg-primary focus:text-primary-foreground data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:data-[highlighted]:bg-destructive data-[variant=destructive]:data-[highlighted]:text-destructive-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    subTrigger:
      "flex cursor-default items-center gap-2 rounded-[var(--poly-brutal-radius,0px)] px-2 py-1.5 text-xs font-bold outline-hidden select-none data-[highlighted]:bg-primary data-[highlighted]:text-primary-foreground data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    checkboxItem:
      "relative flex cursor-default items-center gap-2 rounded-[var(--poly-brutal-radius,0px)] py-1.5 pr-8 pl-2 text-xs font-bold outline-hidden select-none data-[highlighted]:bg-primary data-[highlighted]:text-primary-foreground data-[inset]:pl-8 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    separator: "-mx-1 my-1 h-[2px] bg-foreground",
    shortcut: "ml-auto font-mono text-[10px] font-black uppercase opacity-70",
  },
}

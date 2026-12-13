import type { SlotRecipe } from "../../types"

export const brutalMenubarRecipe: SlotRecipe = {
  component: "menubar",
  style: "brutal",
  slots: {
    root: "flex h-9 items-center gap-1 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background p-1 shadow-[3px_3px_0_var(--foreground)]",
    trigger:
      "flex items-center rounded-none px-2.5 py-1 text-xs font-black uppercase tracking-wider text-foreground outline-hidden select-none transition-colors hover:bg-secondary aria-expanded:bg-primary aria-expanded:text-primary-foreground",
    content:
      "min-w-36 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background p-1 text-foreground shadow-[4px_4px_0_var(--foreground)] duration-100 data-[open]:animate-in data-[open]:fade-in-0",
    item: "group/menubar-item gap-2 rounded-none px-2 py-1.5 text-xs font-bold uppercase tracking-wide focus:bg-primary focus:text-primary-foreground data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive data-[variant=destructive]:focus:text-destructive-foreground data-[disabled]:opacity-50 [&_svg:not([class*='size-'])]:size-4",
    checkboxItem:
      "relative flex cursor-default items-center gap-2 rounded-none py-1.5 pr-2 pl-8 text-xs font-bold uppercase tracking-wide outline-hidden select-none focus:bg-primary focus:text-primary-foreground data-[inset]:pl-8 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    radioItem:
      "relative flex cursor-default items-center gap-2 rounded-none py-1.5 pr-2 pl-8 text-xs font-bold uppercase tracking-wide outline-hidden select-none focus:bg-primary focus:text-primary-foreground data-[inset]:pl-8 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    label:
      "px-2 py-1.5 text-[11px] font-black uppercase tracking-widest text-muted-foreground data-[inset]:pl-8",
    separator: "-mx-1 my-1 h-0.5 bg-foreground",
    shortcut:
      "ml-auto text-[10px] font-black tracking-widest text-muted-foreground group-focus/menubar-item:text-primary-foreground",
    subTrigger:
      "gap-2 rounded-none px-2 py-1.5 text-xs font-bold uppercase tracking-wide focus:bg-primary focus:text-primary-foreground data-[inset]:pl-8 data-[open]:bg-primary data-[open]:text-primary-foreground [&_svg:not([class*='size-'])]:size-4",
    subContent:
      "min-w-32 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background p-1 text-foreground shadow-[4px_4px_0_var(--foreground)] duration-100 data-[open]:animate-in data-[open]:fade-in-0",
  },
}

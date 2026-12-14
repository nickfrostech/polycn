import type { SlotRecipe } from "../../types"

export const frostedMenubarRecipe: SlotRecipe = {
  component: "menubar",
  style: "frosted",
  slots: {
    root: "flex h-9 items-center gap-1 rounded-xl border border-transparent bg-white/55 dark:bg-neutral-900/55 p-1 backdrop-blur-3xl backdrop-saturate-125",
    trigger:
      "flex items-center rounded-lg px-2.5 py-1 text-sm font-medium text-foreground outline-hidden select-none transition-colors hover:bg-white/65 dark:hover:bg-white/10 aria-expanded:bg-white/80 dark:aria-expanded:bg-white/15",
    content:
      "min-w-36 rounded-xl border border-transparent bg-white/75 dark:bg-neutral-900/75 p-1.5 text-foreground backdrop-blur-3xl backdrop-saturate-125 shadow-lg duration-100 data-[open]:animate-in data-[open]:fade-in-0 data-[open]:zoom-in-95",
    item: "group/menubar-item gap-2 rounded-lg px-2.5 py-1.5 text-sm focus:bg-white/70 dark:focus:bg-white/10 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/15 data-[disabled]:opacity-45 [&_svg:not([class*='size-'])]:size-4",
    checkboxItem:
      "relative flex cursor-default items-center gap-2 rounded-lg py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-white/70 dark:focus:bg-white/10 data-[inset]:pl-8 data-[disabled]:pointer-events-none data-[disabled]:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    radioItem:
      "relative flex cursor-default items-center gap-2 rounded-lg py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-white/70 dark:focus:bg-white/10 data-[inset]:pl-8 data-[disabled]:pointer-events-none data-[disabled]:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    label: "px-2.5 py-1.5 text-xs font-semibold text-muted-foreground data-[inset]:pl-8",
    separator: "-mx-1 my-1 h-px bg-foreground/10",
    shortcut: "ml-auto text-xs tracking-widest text-muted-foreground",
    subTrigger:
      "gap-2 rounded-lg px-2.5 py-1.5 text-sm focus:bg-white/70 dark:focus:bg-white/10 data-[inset]:pl-8 data-[open]:bg-white/70 dark:data-[open]:bg-white/10 [&_svg:not([class*='size-'])]:size-4",
    subContent:
      "min-w-32 rounded-xl border border-transparent bg-white/75 dark:bg-neutral-900/75 p-1.5 text-foreground backdrop-blur-3xl backdrop-saturate-125 shadow-lg duration-100 data-[open]:animate-in data-[open]:fade-in-0 data-[open]:zoom-in-95",
  },
}

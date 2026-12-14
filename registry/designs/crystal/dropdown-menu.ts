import type { SlotRecipe } from "../../types"

export const crystalDropdownMenuRecipe: SlotRecipe = {
  component: "dropdown-menu",
  style: "crystal",
  slots: {
    content:
      "z-50 max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-2xl border border-white/65 dark:border-white/22 bg-gradient-to-br from-white/70 via-white/50 to-white/35 dark:from-neutral-900/75 dark:via-neutral-900/55 dark:to-neutral-950/60 p-1.5 text-foreground dark:text-white backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_16px_44px_rgba(0,0,0,0.16)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_20px_50px_rgba(0,0,0,0.55)] transition-all duration-100 outline-none data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    label:
      "px-2.5 py-1.5 text-xs font-bold text-foreground/65 dark:text-white/65 data-[inset]:pl-8",
    item: "group/dropdown-menu-item relative flex cursor-default items-center gap-2 rounded-xl px-2.5 py-1.5 text-sm outline-hidden select-none data-[highlighted]:bg-white/65 dark:data-[highlighted]:bg-white/16 focus:bg-white/65 dark:focus:bg-white/16 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:data-[highlighted]:bg-destructive/15 data-[disabled]:pointer-events-none data-[disabled]:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    subTrigger:
      "flex cursor-default items-center gap-2 rounded-xl px-2.5 py-1.5 text-sm outline-hidden select-none data-[highlighted]:bg-white/65 dark:data-[highlighted]:bg-white/16 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    checkboxItem:
      "relative flex cursor-default items-center gap-2 rounded-xl py-1.5 pr-8 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-white/65 dark:data-[highlighted]:bg-white/16 data-[inset]:pl-8 data-[disabled]:pointer-events-none data-[disabled]:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    separator: "mx-1 my-1 h-px bg-white/50 dark:bg-white/15",
    shortcut: "ml-auto text-xs tracking-widest text-foreground/55 dark:text-white/55",
  },
}

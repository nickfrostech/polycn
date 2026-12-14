import type { SlotRecipe } from "../../types"

export const frostedDropdownMenuRecipe: SlotRecipe = {
  component: "dropdown-menu",
  style: "frosted",
  slots: {
    content:
      "z-50 max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-2xl bg-white/75 dark:bg-neutral-900/75 p-1.5 text-foreground backdrop-blur-3xl backdrop-saturate-150 shadow-[0_16px_44px_rgba(0,0,0,0.1)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.5)] transition-all duration-100 outline-none data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    label:
      "px-2.5 py-1.5 text-xs font-semibold text-foreground/60 data-[inset]:pl-8",
    item: "group/dropdown-menu-item relative flex cursor-default items-center gap-2 rounded-xl px-2.5 py-1.5 text-sm outline-hidden select-none data-[highlighted]:bg-white/70 dark:data-[highlighted]:bg-white/12 focus:bg-white/70 dark:focus:bg-white/12 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:data-[highlighted]:bg-destructive/15 data-[disabled]:pointer-events-none data-[disabled]:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    subTrigger:
      "flex cursor-default items-center gap-2 rounded-xl px-2.5 py-1.5 text-sm outline-hidden select-none data-[highlighted]:bg-white/70 dark:data-[highlighted]:bg-white/12 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    checkboxItem:
      "relative flex cursor-default items-center gap-2 rounded-xl py-1.5 pr-8 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-white/70 dark:data-[highlighted]:bg-white/12 data-[inset]:pl-8 data-[disabled]:pointer-events-none data-[disabled]:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    separator: "mx-1 my-1 h-px bg-foreground/10 dark:bg-white/10",
    shortcut: "ml-auto text-xs tracking-widest text-foreground/50",
  },
}

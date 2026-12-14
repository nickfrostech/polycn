import type { SlotRecipe } from "../../types"

export const crystalMenubarRecipe: SlotRecipe = {
  component: "menubar",
  style: "crystal",
  slots: {
    root: "flex h-9 items-center gap-1 rounded-xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 p-1 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_4px_14px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_16px_rgba(0,0,0,0.3)]",
    trigger:
      "flex items-center rounded-lg px-2.5 py-1 text-sm font-medium text-foreground outline-hidden select-none transition-all hover:bg-white/45 dark:hover:bg-white/12 aria-expanded:bg-white/65 dark:aria-expanded:bg-white/18",
    content:
      "min-w-36 rounded-xl border border-white/65 dark:border-white/20 bg-gradient-to-br from-white/75 via-white/60 to-white/45 dark:from-neutral-900/80 dark:via-neutral-900/70 dark:to-neutral-900/60 p-1.5 text-foreground backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_12px_32px_rgba(0,0,0,0.14)] duration-100 data-[open]:animate-in data-[open]:fade-in-0 data-[open]:zoom-in-95",
    item: "group/menubar-item gap-2 rounded-lg px-2.5 py-1.5 text-sm focus:bg-white/55 dark:focus:bg-white/14 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/15 data-[disabled]:opacity-40 [&_svg:not([class*='size-'])]:size-4",
    checkboxItem:
      "relative flex cursor-default items-center gap-2 rounded-lg py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-white/55 dark:focus:bg-white/14 data-[inset]:pl-8 data-[disabled]:pointer-events-none data-[disabled]:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    radioItem:
      "relative flex cursor-default items-center gap-2 rounded-lg py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-white/55 dark:focus:bg-white/14 data-[inset]:pl-8 data-[disabled]:pointer-events-none data-[disabled]:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    label: "px-2.5 py-1.5 text-xs font-semibold text-foreground/70 data-[inset]:pl-8",
    separator: "-mx-1 my-1 h-px bg-white/45 dark:bg-white/15",
    shortcut: "ml-auto text-xs tracking-widest text-foreground/60 dark:text-white/55",
    subTrigger:
      "gap-2 rounded-lg px-2.5 py-1.5 text-sm focus:bg-white/55 dark:focus:bg-white/14 data-[inset]:pl-8 data-[open]:bg-white/55 dark:data-[open]:bg-white/14 [&_svg:not([class*='size-'])]:size-4",
    subContent:
      "min-w-32 rounded-xl border border-white/65 dark:border-white/20 bg-gradient-to-br from-white/75 via-white/60 to-white/45 dark:from-neutral-900/80 dark:via-neutral-900/70 dark:to-neutral-900/60 p-1.5 text-foreground backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_12px_32px_rgba(0,0,0,0.14)] duration-100 data-[open]:animate-in data-[open]:fade-in-0 data-[open]:zoom-in-95",
  },
}

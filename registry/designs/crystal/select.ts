import type { SlotRecipe } from "../../types"

export const crystalSelectRecipe: SlotRecipe = {
  component: "select",
  style: "crystal",
  slots: {
    trigger:
      "flex w-fit items-center justify-between gap-2 rounded-xl border border-white/65 dark:border-white/22 bg-gradient-to-br from-white/45 via-white/25 to-white/12 dark:from-white/14 dark:via-white/8 dark:to-white/4 py-2 pr-2.5 pl-3.5 text-sm whitespace-nowrap backdrop-blur-xl backdrop-saturate-150 text-foreground dark:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_4px_14px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_16px_rgba(0,0,0,0.3)] transition-all outline-none hover:border-white/85 dark:hover:border-white/35 focus-visible:ring-3 focus-visible:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-40 data-[placeholder]:text-foreground/60 dark:data-[placeholder]:text-white/60 data-[size=default]:h-9 data-[size=sm]:h-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    content:
      "relative isolate z-50 max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-2xl border border-white/65 dark:border-white/22 bg-gradient-to-br from-white/75 via-white/55 to-white/40 dark:from-neutral-900/80 dark:via-neutral-900/60 dark:to-neutral-950/70 text-foreground dark:text-white backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_16px_44px_rgba(0,0,0,0.16)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_20px_50px_rgba(0,0,0,0.55)] transition-all duration-100 data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    label: "px-2.5 py-1.5 text-xs font-bold text-foreground/65 dark:text-white/65",
    item: "relative flex w-full cursor-default items-center gap-2 rounded-xl py-1.5 pr-8 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-white/65 dark:data-[highlighted]:bg-white/16 focus:bg-white/65 dark:focus:bg-white/16 data-[disabled]:pointer-events-none data-[disabled]:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    separator: "pointer-events-none mx-1 my-1 h-px bg-white/50 dark:bg-white/15",
    scrollButton: "z-10 flex w-full cursor-default items-center justify-center py-1",
  },
}

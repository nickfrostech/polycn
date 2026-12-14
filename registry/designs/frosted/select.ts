import type { SlotRecipe } from "../../types"

export const frostedSelectRecipe: SlotRecipe = {
  component: "select",
  style: "frosted",
  slots: {
    trigger:
      "flex w-fit items-center justify-between gap-2 rounded-xl border border-transparent bg-white/55 dark:bg-neutral-900/55 py-2 pr-2.5 pl-3.5 text-sm whitespace-nowrap backdrop-blur-3xl backdrop-saturate-125 text-foreground transition-all outline-none hover:bg-white/70 dark:hover:bg-neutral-900/70 focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-45 data-[placeholder]:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    content:
      "relative isolate z-50 max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-2xl bg-white/75 dark:bg-neutral-900/75 text-foreground backdrop-blur-3xl backdrop-saturate-150 shadow-[0_16px_44px_rgba(0,0,0,0.1)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.5)] transition-all duration-100 data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    label: "px-2.5 py-1.5 text-xs font-semibold text-foreground/60",
    item: "relative flex w-full cursor-default items-center gap-2 rounded-xl py-1.5 pr-8 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-white/70 dark:data-[highlighted]:bg-white/12 focus:bg-white/70 dark:focus:bg-white/12 data-[disabled]:pointer-events-none data-[disabled]:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    separator: "pointer-events-none mx-1 my-1 h-px bg-foreground/10 dark:bg-white/10",
    scrollButton: "z-10 flex w-full cursor-default items-center justify-center py-1",
  },
}

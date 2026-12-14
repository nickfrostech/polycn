import type { SlotRecipe } from "../../types"

export const vanguardSelectRecipe: SlotRecipe = {
  component: "select",
  style: "vanguard",
  slots: {
    trigger:
      "flex w-fit items-center justify-between gap-2 rounded-none border border-primary/60 bg-white/90 dark:bg-neutral-950/90 py-2 pr-2.5 pl-3 font-mono text-xs uppercase tracking-widest whitespace-nowrap text-primary [clip-path:polygon(0_0,calc(100%-7px)_0,100%_7px,100%_100%,7px_100%,0_calc(100%-7px))] transition-all outline-none hover:border-primary hover:bg-primary/10 focus-visible:border-primary focus-visible:shadow-[0_0_14px_color-mix(in_oklch,var(--primary),transparent_60%)] disabled:cursor-not-allowed disabled:opacity-30 data-[placeholder]:text-primary/55 data-[size=default]:h-9 data-[size=sm]:h-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    content:
      "relative isolate z-50 max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-none border border-primary/70 bg-white dark:bg-neutral-950 font-mono text-foreground [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))] shadow-[0_0_24px_color-mix(in_oklch,var(--primary),transparent_72%)] transition-all duration-100 data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    label: "px-2 py-1.5 text-[10px] font-bold uppercase tracking-widest text-primary/70",
    item: "relative flex w-full cursor-default items-center gap-2 rounded-none py-1.5 pr-8 pl-2 text-xs uppercase tracking-wider outline-hidden select-none data-[highlighted]:bg-primary/20 data-[highlighted]:text-primary focus:bg-primary/20 focus:text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-30 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
    separator: "pointer-events-none -mx-1 my-1 h-px bg-primary/30",
    scrollButton:
      "z-10 flex w-full cursor-default items-center justify-center bg-neutral-950/90 py-1 text-primary",
  },
}

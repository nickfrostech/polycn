import type { SlotRecipe } from "../../types"

export const brutalSelectRecipe: SlotRecipe = {
  component: "select",
  style: "brutal",
  slots: {
    trigger:
      "flex w-fit items-center justify-between gap-2 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background py-2 pr-2.5 pl-3 text-xs font-black uppercase tracking-wide whitespace-nowrap text-foreground shadow-[3px_3px_0_var(--foreground)] transition-all outline-none hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_var(--foreground)] focus-visible:ring-2 focus-visible:ring-foreground/40 disabled:cursor-not-allowed disabled:opacity-50 data-[placeholder]:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    content:
      "relative isolate z-50 max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-card text-foreground shadow-[5px_5px_0_var(--foreground)] transition-all duration-100 data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    label: "px-2 py-1.5 text-[11px] font-black uppercase tracking-wider text-muted-foreground",
    item: "relative flex w-full cursor-default items-center gap-2 rounded-[var(--poly-brutal-radius,0px)] py-1.5 pr-8 pl-2 text-xs font-bold outline-hidden select-none data-[highlighted]:bg-primary data-[highlighted]:text-primary-foreground focus:bg-primary focus:text-primary-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    separator: "pointer-events-none -mx-1 my-1 h-[2px] bg-foreground",
    scrollButton: "z-10 flex w-full cursor-default items-center justify-center bg-card py-1",
  },
}

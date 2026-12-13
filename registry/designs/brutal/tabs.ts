import type { SlotRecipe } from "../../types"

export const brutalTabsRecipe: SlotRecipe = {
  component: "tabs",
  style: "brutal",
  slots: {
    root: "group/tabs flex gap-3 data-[orientation=horizontal]:flex-col",
    listBase:
      "group/tabs-list inline-flex w-fit items-center justify-center rounded-[var(--poly-brutal-radius,0px)] p-1 text-foreground group-data-[orientation=horizontal]/tabs:h-10 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:border-0 data-[variant=line]:p-0",
    listDefault: "border-2 border-foreground bg-background",
    listLine: "gap-1 bg-transparent border-b-2 border-foreground",
    trigger:
      "relative inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-[var(--poly-brutal-radius,0px)] px-3 py-1 text-xs font-black uppercase tracking-wider whitespace-nowrap text-foreground/70 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-foreground/40 disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-primary data-[active]:text-primary-foreground group-data-[variant=line]/tabs-list:data-[active]:bg-transparent group-data-[variant=line]/tabs-list:data-[active]:text-foreground after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-2px] group-data-[orientation=horizontal]/tabs:after:h-[3px] group-data-[variant=line]/tabs-list:data-[active]:after:opacity-100 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    content: "flex-1 text-sm outline-none",
  },
}

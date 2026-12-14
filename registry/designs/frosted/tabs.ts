import type { SlotRecipe } from "../../types"

export const frostedTabsRecipe: SlotRecipe = {
  component: "tabs",
  style: "frosted",
  slots: {
    root: "group/tabs flex gap-2.5 data-[orientation=horizontal]:flex-col",
    listBase:
      "group/tabs-list inline-flex w-fit items-center justify-center rounded-xl p-1 text-foreground/70 backdrop-blur-3xl backdrop-saturate-125 group-data-[orientation=horizontal]/tabs:h-10 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:rounded-none data-[variant=line]:p-0 data-[variant=line]:backdrop-blur-none",
    listDefault: "bg-white/50 dark:bg-neutral-900/50",
    listLine: "gap-1 bg-transparent",
    trigger:
      "relative inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1 text-sm font-medium whitespace-nowrap text-foreground/65 transition-all hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-45 data-[active]:bg-white/85 dark:data-[active]:bg-white/16 data-[active]:text-foreground group-data-[variant=default]/tabs-list:data-[active]:shadow-[0_2px_10px_rgba(0,0,0,0.06)] group-data-[variant=line]/tabs-list:data-[active]:bg-transparent after:absolute after:bg-primary after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-0 group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[variant=line]/tabs-list:data-[active]:after:opacity-100 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    content: "flex-1 text-sm outline-none",
  },
}

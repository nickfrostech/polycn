import type { SlotRecipe } from "../../types"

export const crystalTabsRecipe: SlotRecipe = {
  component: "tabs",
  style: "crystal",
  slots: {
    root: "group/tabs flex gap-2.5 data-[orientation=horizontal]:flex-col",
    listBase:
      "group/tabs-list inline-flex w-fit items-center justify-center rounded-xl border p-1 text-foreground/75 dark:text-white/75 backdrop-blur-xl backdrop-saturate-150 group-data-[orientation=horizontal]/tabs:h-10 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:rounded-none data-[variant=line]:border-transparent data-[variant=line]:p-0 data-[variant=line]:shadow-none",
    listDefault:
      "border-white/65 dark:border-white/20 bg-gradient-to-br from-white/40 via-white/20 to-white/10 dark:from-white/12 dark:via-white/6 dark:to-white/4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_4px_16px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_20px_rgba(0,0,0,0.35)]",
    listLine: "gap-1 bg-transparent",
    trigger:
      "relative inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-lg border border-transparent px-3 py-1 text-sm font-medium whitespace-nowrap text-foreground/70 dark:text-white/70 transition-all hover:text-foreground dark:hover:text-white focus-visible:ring-3 focus-visible:ring-primary/25 disabled:pointer-events-none disabled:opacity-40 data-[active]:border-white/75 dark:data-[active]:border-white/30 data-[active]:bg-gradient-to-br data-[active]:from-white/70 data-[active]:via-white/45 data-[active]:to-white/25 dark:data-[active]:from-white/22 dark:data-[active]:via-white/14 dark:data-[active]:to-white/8 data-[active]:text-foreground dark:data-[active]:text-white group-data-[variant=default]/tabs-list:data-[active]:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_10px_rgba(0,0,0,0.08)] group-data-[variant=line]/tabs-list:data-[active]:border-transparent group-data-[variant=line]/tabs-list:data-[active]:bg-none group-data-[variant=line]/tabs-list:data-[active]:shadow-none after:absolute after:bg-primary after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-0 group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[variant=line]/tabs-list:data-[active]:after:opacity-100 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    content: "flex-1 text-sm outline-none",
  },
}

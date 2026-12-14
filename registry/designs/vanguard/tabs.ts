import type { SlotRecipe } from "../../types"

export const vanguardTabsRecipe: SlotRecipe = {
  component: "tabs",
  style: "vanguard",
  slots: {
    root: "group/tabs flex gap-2.5 font-mono data-[orientation=horizontal]:flex-col",
    listBase:
      "group/tabs-list inline-flex w-fit items-center justify-center rounded-none p-1 text-primary/70 group-data-[orientation=horizontal]/tabs:h-10 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:border-0 data-[variant=line]:p-0 data-[variant=line]:[clip-path:none]",
    listDefault:
      "border border-primary/50 bg-primary/10 [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,6px_100%,0_calc(100%-6px))]",
    listLine: "gap-1 bg-transparent border-b border-primary/30",
    trigger:
      "relative inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-none px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest whitespace-nowrap text-foreground/70 dark:text-primary/70 transition-all hover:text-primary focus-visible:outline-none disabled:pointer-events-none disabled:opacity-30 data-[active]:bg-primary/20 data-[active]:text-primary data-[active]:shadow-[inset_0_0_10px_color-mix(in_oklch,var(--primary),transparent_70%)] group-data-[variant=line]/tabs-list:data-[active]:bg-transparent group-data-[variant=line]/tabs-list:data-[active]:shadow-none after:absolute after:bg-primary after:opacity-0 after:shadow-[0_0_8px_color-mix(in_oklch,var(--primary),transparent_30%)] after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-1px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[variant=line]/tabs-list:data-[active]:after:opacity-100 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
    content: "flex-1 text-xs outline-none",
  },
}

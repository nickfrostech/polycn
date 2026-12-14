import type { SlotRecipe } from "../../types"

export const vanguardSidebarRecipe: SlotRecipe = {
  component: "sidebar",
  style: "vanguard",
  slots: {
    wrapper: "group/sidebar-wrapper flex min-h-svh w-full",
    staticSidebar:
      "flex h-full w-(--sidebar-width) flex-col rounded-none border border-primary/45 bg-white/90 dark:bg-neutral-950/85 text-foreground [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",
    inner:
      "flex size-full flex-col border border-primary/45 bg-white/90 dark:bg-neutral-950/85 group-data-[variant=floating]:[clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",
    inset:
      "relative flex w-full flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:border md:peer-data-[variant=inset]:border-primary/35 md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
    groupLabel:
      "flex h-8 shrink-0 items-center rounded-none px-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary/75 outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 [&>svg]:size-3.5 [&>svg]:shrink-0",
    menuButton:
      "peer/menu-button group/menu-button flex w-full items-center gap-2 overflow-hidden rounded-none p-2 text-left font-mono text-xs uppercase tracking-wider outline-hidden transition-colors group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-primary/15 hover:text-primary focus-visible:ring-1 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-35 data-[active]:bg-primary/20 data-[active]:text-primary data-[active]:font-semibold [&_svg]:size-3.5 [&_svg]:shrink-0 [&>span:last-child]:truncate",
    menuButtonOutline:
      "border border-primary/40 bg-primary/5 hover:border-primary hover:bg-primary/15",
    menuSub:
      "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-primary/35 px-2.5 py-0.5 group-data-[collapsible=icon]:hidden",
    menuSubButton:
      "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-none px-2 font-mono text-foreground/85 outline-hidden group-data-[collapsible=icon]:hidden hover:bg-primary/15 hover:text-primary data-[size=md]:text-xs data-[size=sm]:text-[11px] data-[active]:bg-primary/20 data-[active]:text-primary [&>span:last-child]:truncate [&>svg]:size-3.5 [&>svg]:shrink-0",
    menuBadge:
      "pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-none border border-primary/45 bg-primary/10 px-1 font-mono text-[10px] font-semibold text-primary tabular-nums select-none group-data-[collapsible=icon]:hidden",
    separator: "mx-2 w-auto bg-primary/30",
  },
}

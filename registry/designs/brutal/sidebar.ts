import type { SlotRecipe } from "../../types"

export const brutalSidebarRecipe: SlotRecipe = {
  component: "sidebar",
  style: "brutal",
  slots: {
    wrapper: "group/sidebar-wrapper flex min-h-svh w-full",
    staticSidebar:
      "flex h-full w-(--sidebar-width) flex-col rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0_var(--foreground)]",
    inner:
      "flex size-full flex-col border-2 border-foreground bg-background group-data-[variant=floating]:shadow-[4px_4px_0_var(--foreground)]",
    inset:
      "relative flex w-full flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:border-2 md:peer-data-[variant=inset]:border-foreground md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
    groupLabel:
      "flex h-8 shrink-0 items-center rounded-none px-2 text-[11px] font-black uppercase tracking-widest text-muted-foreground outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 [&>svg]:size-4 [&>svg]:shrink-0",
    menuButton:
      "peer/menu-button group/menu-button flex w-full items-center gap-2 overflow-hidden rounded-none p-2 text-left text-xs font-bold uppercase tracking-wide outline-hidden transition-colors group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-secondary focus-visible:outline-2 focus-visible:outline-foreground disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-primary data-[active]:text-primary-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate",
    menuButtonOutline:
      "border-2 border-foreground bg-background hover:bg-secondary",
    menuSub:
      "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l-2 border-foreground px-2.5 py-0.5 group-data-[collapsible=icon]:hidden",
    menuSubButton:
      "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-none px-2 font-bold text-foreground outline-hidden group-data-[collapsible=icon]:hidden hover:bg-secondary data-[size=md]:text-xs data-[size=sm]:text-[11px] data-[active]:bg-primary data-[active]:text-primary-foreground [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
    menuBadge:
      "pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-none border border-foreground bg-secondary px-1 text-[10px] font-black text-foreground tabular-nums select-none group-data-[collapsible=icon]:hidden",
    separator: "mx-2 w-auto h-0.5 bg-foreground",
  },
}

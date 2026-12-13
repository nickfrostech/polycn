import type { SlotRecipe } from "../../types"

export const defaultSidebarRecipe: SlotRecipe = {
  component: "sidebar",
  style: "default",
  slots: {
    wrapper:
      "group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-[var(--sidebar,var(--muted))]",
    staticSidebar:
      "flex h-full w-(--sidebar-width) flex-col bg-[var(--sidebar,var(--card))] text-[var(--sidebar-foreground,var(--foreground))] border-r border-[var(--sidebar-border,var(--border))]",
    inner:
      "flex size-full flex-col bg-[var(--sidebar,var(--card))] group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:shadow-sm group-data-[variant=floating]:ring-1 group-data-[variant=floating]:ring-[var(--sidebar-border,var(--border))]",
    inset:
      "relative flex w-full flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
    groupLabel:
      "flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-muted-foreground outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
    menuButton:
      "peer/menu-button group/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 active:bg-accent active:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[open]:hover:bg-accent data-[open]:hover:text-accent-foreground data-[active]:bg-accent data-[active]:font-medium data-[active]:text-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate",
    menuButtonOutline:
      "bg-background shadow-[0_0_0_1px_var(--border)] hover:bg-accent hover:text-accent-foreground",
    menuSub:
      "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-border px-2.5 py-0.5 group-data-[collapsible=icon]:hidden",
    menuSubButton:
      "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-foreground outline-hidden group-data-[collapsible=icon]:hidden hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 data-[size=md]:text-sm data-[size=sm]:text-xs data-[active]:bg-accent data-[active]:text-accent-foreground [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
    menuBadge:
      "pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium text-muted-foreground tabular-nums select-none group-data-[collapsible=icon]:hidden",
    separator: "mx-2 w-auto bg-border",
  },
}

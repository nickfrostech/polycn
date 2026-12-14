import type { SlotRecipe } from "../../types"

export const frostedSidebarRecipe: SlotRecipe = {
  component: "sidebar",
  style: "frosted",
  slots: {
    wrapper: "group/sidebar-wrapper flex min-h-svh w-full",
    staticSidebar:
      "flex h-full w-(--sidebar-width) flex-col rounded-2xl bg-white/55 dark:bg-neutral-900/55 text-foreground backdrop-blur-3xl backdrop-saturate-125",
    inner:
      "flex size-full flex-col bg-white/55 dark:bg-neutral-900/55 backdrop-blur-3xl backdrop-saturate-125 group-data-[variant=floating]:rounded-2xl group-data-[variant=floating]:shadow-lg",
    inset:
      "relative flex w-full flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-2xl md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
    groupLabel:
      "flex h-8 shrink-0 items-center rounded-lg px-2.5 text-xs font-medium text-muted-foreground outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 [&>svg]:size-4 [&>svg]:shrink-0",
    menuButton:
      "peer/menu-button group/menu-button flex w-full items-center gap-2 overflow-hidden rounded-xl p-2 text-left text-sm outline-hidden transition-all group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-white/65 dark:hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-45 data-[active]:bg-white/80 dark:data-[active]:bg-white/15 data-[active]:font-medium [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate",
    menuButtonOutline:
      "bg-white/45 dark:bg-white/8 hover:bg-white/70 dark:hover:bg-white/14",
    menuSub:
      "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-foreground/10 px-2.5 py-0.5 group-data-[collapsible=icon]:hidden",
    menuSubButton:
      "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-lg px-2 text-foreground/85 outline-hidden group-data-[collapsible=icon]:hidden hover:bg-white/60 dark:hover:bg-white/10 data-[size=md]:text-sm data-[size=sm]:text-xs data-[active]:bg-white/75 dark:data-[active]:bg-white/14 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
    menuBadge:
      "pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-lg bg-white/50 dark:bg-white/10 px-1.5 text-xs font-medium text-foreground/80 tabular-nums select-none group-data-[collapsible=icon]:hidden",
    separator: "mx-2 w-auto bg-foreground/10",
  },
}

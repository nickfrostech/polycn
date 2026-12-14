import type { SlotRecipe } from "../../types"

export const crystalSidebarRecipe: SlotRecipe = {
  component: "sidebar",
  style: "crystal",
  slots: {
    wrapper: "group/sidebar-wrapper flex min-h-svh w-full",
    staticSidebar:
      "flex h-full w-(--sidebar-width) flex-col rounded-2xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 text-foreground backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_24px_rgba(0,0,0,0.08)]",
    inner:
      "flex size-full flex-col border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/50 via-white/30 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 backdrop-blur-xl backdrop-saturate-150 group-data-[variant=floating]:rounded-2xl group-data-[variant=floating]:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_10px_28px_rgba(0,0,0,0.12)]",
    inset:
      "relative flex w-full flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-2xl md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
    groupLabel:
      "flex h-8 shrink-0 items-center rounded-lg px-2.5 text-xs font-semibold text-foreground/65 dark:text-white/60 outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 [&>svg]:size-4 [&>svg]:shrink-0",
    menuButton:
      "peer/menu-button group/menu-button flex w-full items-center gap-2 overflow-hidden rounded-xl p-2 text-left text-sm outline-hidden transition-all group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-white/45 dark:hover:bg-white/12 focus-visible:ring-3 focus-visible:ring-primary/25 disabled:pointer-events-none disabled:opacity-40 data-[active]:bg-white/65 dark:data-[active]:bg-white/18 data-[active]:font-medium data-[active]:shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate",
    menuButtonOutline:
      "border border-white/55 dark:border-white/20 bg-white/30 dark:bg-white/8 hover:bg-white/50 dark:hover:bg-white/14",
    menuSub:
      "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-white/45 dark:border-white/15 px-2.5 py-0.5 group-data-[collapsible=icon]:hidden",
    menuSubButton:
      "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-lg px-2 text-foreground/85 outline-hidden group-data-[collapsible=icon]:hidden hover:bg-white/45 dark:hover:bg-white/12 data-[size=md]:text-sm data-[size=sm]:text-xs data-[active]:bg-white/60 dark:data-[active]:bg-white/16 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
    menuBadge:
      "pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-lg border border-white/55 dark:border-white/20 bg-white/45 dark:bg-white/10 px-1.5 text-xs font-medium text-foreground tabular-nums select-none group-data-[collapsible=icon]:hidden",
    separator: "mx-2 w-auto bg-white/45 dark:bg-white/15",
  },
}

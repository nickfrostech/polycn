import type { SlotRecipe } from "../../types"

export const vanguardNavigationMenuRecipe: SlotRecipe = {
  component: "navigation-menu",
  style: "vanguard",
  slots: {
    root: "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
    list: "group flex flex-1 list-none items-center justify-center gap-1 rounded-none border border-primary/45 bg-white/90 dark:bg-neutral-950/85 p-1 [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]",
    trigger:
      "group/navigation-menu-trigger inline-flex h-8 w-max items-center justify-center rounded-none px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors outline-none hover:bg-primary/15 hover:text-primary focus-visible:ring-1 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-35 data-[popup-open]:bg-primary/20 data-[popup-open]:text-primary data-[open]:bg-primary/20 data-[open]:text-primary",
    content:
      "h-full w-auto p-2.5 transition-[opacity,transform,translate] duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0",
    popup:
      "relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-none border border-primary/50 bg-white/95 dark:bg-neutral-950/95 text-foreground [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))] shadow-[0_0_24px_color-mix(in_oklch,var(--primary),transparent_80%)] transition-[opacity,transform,width,height,scale,translate] duration-200 outline-none data-[ending-style]:opacity-0 data-[starting-style]:opacity-0",
    link: "flex items-center gap-1.5 rounded-none p-2 font-mono text-xs uppercase tracking-wider transition-colors outline-none hover:bg-primary/15 hover:text-primary focus-visible:ring-1 focus-visible:ring-primary data-[active=true]:bg-primary/20 data-[active=true]:text-primary [&_svg:not([class*='size-'])]:size-3.5",
    indicator:
      "relative top-[60%] h-2 w-2 rotate-45 border-t border-l border-primary/60 bg-white dark:bg-neutral-950",
  },
}

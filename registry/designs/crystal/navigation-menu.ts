import type { SlotRecipe } from "../../types"

export const crystalNavigationMenuRecipe: SlotRecipe = {
  component: "navigation-menu",
  style: "crystal",
  slots: {
    root: "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
    list: "group flex flex-1 list-none items-center justify-center gap-1 rounded-xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 p-1 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_4px_14px_rgba(0,0,0,0.06)]",
    trigger:
      "group/navigation-menu-trigger inline-flex h-8 w-max items-center justify-center rounded-lg px-3.5 py-1.5 text-sm font-medium text-foreground transition-all outline-none hover:bg-white/45 dark:hover:bg-white/12 focus-visible:ring-3 focus-visible:ring-primary/25 disabled:pointer-events-none disabled:opacity-40 data-[popup-open]:bg-white/65 dark:data-[popup-open]:bg-white/18 data-[open]:bg-white/65",
    content:
      "h-full w-auto p-2.5 transition-[opacity,transform,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[ending-style]:opacity-0 data-[starting-style]:opacity-0",
    popup:
      "relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-2xl border border-white/65 dark:border-white/20 bg-gradient-to-br from-white/75 via-white/60 to-white/45 dark:from-neutral-900/80 dark:via-neutral-900/70 dark:to-neutral-900/60 text-foreground backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_14px_36px_rgba(0,0,0,0.14)] transition-[opacity,transform,width,height,scale,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] outline-none data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
    link: "flex items-center gap-1.5 rounded-lg p-2 text-sm transition-all outline-none hover:bg-white/55 dark:hover:bg-white/14 focus-visible:ring-3 focus-visible:ring-primary/25 data-[active=true]:bg-white/60 dark:data-[active=true]:bg-white/16 [&_svg:not([class*='size-'])]:size-4",
    indicator:
      "relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm border-t border-l border-white/60 bg-white/70 dark:bg-neutral-900/70",
  },
}

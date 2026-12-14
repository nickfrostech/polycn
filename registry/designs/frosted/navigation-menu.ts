import type { SlotRecipe } from "../../types"

export const frostedNavigationMenuRecipe: SlotRecipe = {
  component: "navigation-menu",
  style: "frosted",
  slots: {
    root: "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
    list: "group flex flex-1 list-none items-center justify-center gap-1 rounded-xl bg-white/50 dark:bg-neutral-900/50 p-1 backdrop-blur-3xl",
    trigger:
      "group/navigation-menu-trigger inline-flex h-8 w-max items-center justify-center rounded-lg px-3.5 py-1.5 text-sm font-medium text-foreground transition-all outline-none hover:bg-white/65 dark:hover:bg-white/10 focus:bg-white/65 focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-45 data-[popup-open]:bg-white/80 dark:data-[popup-open]:bg-white/15 data-[open]:bg-white/80",
    content:
      "h-full w-auto p-2.5 transition-[opacity,transform,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[ending-style]:opacity-0 data-[starting-style]:opacity-0",
    popup:
      "relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-2xl border border-transparent bg-white/75 dark:bg-neutral-900/75 text-foreground backdrop-blur-3xl backdrop-saturate-125 shadow-xl transition-[opacity,transform,width,height,scale,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] outline-none data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
    link: "flex items-center gap-1.5 rounded-lg p-2 text-sm transition-all outline-none hover:bg-white/65 dark:hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary/40 data-[active=true]:bg-white/75 dark:data-[active=true]:bg-white/12 [&_svg:not([class*='size-'])]:size-4",
    indicator:
      "relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-white/75 dark:bg-neutral-900/75",
  },
}

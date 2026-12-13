import type { SlotRecipe } from "../../types"

export const brutalNavigationMenuRecipe: SlotRecipe = {
  component: "navigation-menu",
  style: "brutal",
  slots: {
    root: "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
    list: "group flex flex-1 list-none items-center justify-center gap-1 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background p-1 shadow-[3px_3px_0_var(--foreground)]",
    trigger:
      "group/navigation-menu-trigger inline-flex h-8 w-max items-center justify-center rounded-none px-3 py-1.5 text-xs font-black uppercase tracking-wider text-foreground transition-colors outline-none hover:bg-secondary focus-visible:outline-2 focus-visible:outline-foreground disabled:pointer-events-none disabled:opacity-50 data-[popup-open]:bg-primary data-[popup-open]:text-primary-foreground data-[open]:bg-primary data-[open]:text-primary-foreground",
    content:
      "h-full w-auto p-2.5 transition-[opacity,transform,translate] duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0",
    popup:
      "relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0_var(--foreground)] transition-[opacity,transform,width,height,scale,translate] duration-200 outline-none data-[ending-style]:opacity-0 data-[starting-style]:opacity-0",
    link: "flex items-center gap-1.5 rounded-none p-2 text-xs font-bold uppercase tracking-wide transition-colors outline-none hover:bg-secondary focus-visible:outline-2 focus-visible:outline-foreground data-[active=true]:bg-primary data-[active=true]:text-primary-foreground [&_svg:not([class*='size-'])]:size-4",
    indicator:
      "relative top-[60%] h-2 w-2 rotate-45 border-t-2 border-l-2 border-foreground bg-background",
  },
}

import type { SlotRecipe } from "../../types"

export const brutalButtonGroupRecipe: SlotRecipe = {
  component: "button-group",
  style: "brutal",
  slots: {
    root: "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
    horizontal:
      "[&>[data-slot]]:rounded-none [&>[data-slot]~[data-slot]]:border-l-0",
    vertical:
      "flex-col [&>[data-slot]]:rounded-none [&>[data-slot]~[data-slot]]:border-t-0",
    text: "flex items-center gap-2 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-secondary px-2.5 text-sm font-black uppercase tracking-tight text-foreground shadow-[3px_3px_0_var(--foreground)] [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
    separator:
      "relative self-stretch bg-foreground data-[orientation=horizontal]:mx-0 data-[orientation=horizontal]:w-auto data-[orientation=vertical]:my-0 data-[orientation=vertical]:h-auto",
  },
}

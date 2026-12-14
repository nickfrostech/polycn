import type { SlotRecipe } from "../../types"

export const vanguardButtonGroupRecipe: SlotRecipe = {
  component: "button-group",
  style: "vanguard",
  slots: {
    root: "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
    horizontal:
      "[&>[data-slot]]:rounded-none [&>[data-slot]]:[clip-path:none] [&>[data-slot]~[data-slot]]:border-l-0",
    vertical:
      "flex-col [&>[data-slot]]:rounded-none [&>[data-slot]]:[clip-path:none] [&>[data-slot]~[data-slot]]:border-t-0",
    text: "flex items-center gap-2 rounded-none border border-primary/50 bg-primary/10 px-3 font-mono text-xs font-semibold uppercase tracking-widest text-primary [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3.5",
    separator:
      "relative self-stretch bg-primary/40 data-[orientation=horizontal]:mx-0 data-[orientation=horizontal]:w-auto data-[orientation=vertical]:my-0 data-[orientation=vertical]:h-auto",
  },
}

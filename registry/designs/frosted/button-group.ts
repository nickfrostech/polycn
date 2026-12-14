import type { SlotRecipe } from "../../types"

export const frostedButtonGroupRecipe: SlotRecipe = {
  component: "button-group",
  style: "frosted",
  slots: {
    root: "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-xl [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
    horizontal:
      "[&>[data-slot]]:rounded-r-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-xl! [&>[data-slot]~[data-slot]]:rounded-l-none [&>[data-slot]~[data-slot]]:border-l-0",
    vertical:
      "flex-col [&>[data-slot]]:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-xl! [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0",
    text: "flex items-center gap-2 rounded-xl border border-transparent bg-white/45 dark:bg-neutral-900/45 px-3 text-sm font-medium text-foreground/85 backdrop-blur-3xl backdrop-saturate-125 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
    separator:
      "relative self-stretch bg-foreground/10 data-[orientation=horizontal]:mx-px data-[orientation=horizontal]:w-auto data-[orientation=vertical]:my-px data-[orientation=vertical]:h-auto",
  },
}

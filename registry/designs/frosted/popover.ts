import type { SlotRecipe } from "../../types"

export const frostedPopoverRecipe: SlotRecipe = {
  component: "popover",
  style: "frosted",
  slots: {
    content:
      "z-50 flex w-72 origin-(--transform-origin) flex-col gap-4 rounded-2xl bg-white/75 dark:bg-neutral-900/75 p-4 text-sm text-foreground backdrop-blur-3xl backdrop-saturate-150 shadow-[0_16px_44px_rgba(0,0,0,0.1)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.5)] transition-all duration-100 outline-hidden data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    header: "flex flex-col gap-1 text-sm",
    title: "font-semibold tracking-tight",
    description: "text-foreground/70",
  },
}

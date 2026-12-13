import type { SlotRecipe } from "../../types"

export const brutalPopoverRecipe: SlotRecipe = {
  component: "popover",
  style: "brutal",
  slots: {
    content:
      "z-50 flex w-72 origin-(--transform-origin) flex-col gap-4 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-card p-4 text-sm text-foreground shadow-[5px_5px_0_var(--foreground)] transition-all duration-100 outline-hidden data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    header: "flex flex-col gap-1 text-sm",
    title: "font-black uppercase tracking-wide text-xs",
    description: "text-xs font-medium text-muted-foreground",
  },
}

import type { SlotRecipe } from "../../types"

export const defaultPopoverRecipe: SlotRecipe = {
  component: "popover",
  style: "default",
  slots: {
    content:
      "z-50 flex w-72 origin-(--transform-origin) flex-col gap-4 rounded-md bg-popover p-4 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 transition-all duration-100 outline-hidden data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    header: "flex flex-col gap-1 text-sm",
    title: "font-medium",
    description: "text-muted-foreground",
  },
}

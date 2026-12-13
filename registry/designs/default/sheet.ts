import type { SlotRecipe } from "../../types"

export const defaultSheetRecipe: SlotRecipe = {
  component: "sheet",
  style: "default",
  slots: {
    overlay:
      "fixed inset-0 z-50 bg-black/25 backdrop-blur-xs transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
    content:
      "fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:border-border data-[side=bottom]:data-[starting-style]:translate-y-10 data-[side=bottom]:data-[ending-style]:translate-y-10 data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:border-border data-[side=left]:data-[starting-style]:-translate-x-10 data-[side=left]:data-[ending-style]:-translate-x-10 data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:border-border data-[side=right]:data-[starting-style]:translate-x-10 data-[side=right]:data-[ending-style]:translate-x-10 data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:border-border data-[side=top]:data-[starting-style]:-translate-y-10 data-[side=top]:data-[ending-style]:-translate-y-10 data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
    header: "flex flex-col gap-1.5 p-4",
    footer: "mt-auto flex flex-col gap-2 p-4",
    title: "cn-font-heading font-medium text-foreground",
    description: "text-sm text-muted-foreground",
  },
}

import type { SlotRecipe } from "../../types"

export const brutalSheetRecipe: SlotRecipe = {
  component: "sheet",
  style: "brutal",
  slots: {
    overlay:
      "fixed inset-0 z-50 bg-black/40 transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
    content:
      "fixed z-50 flex flex-col gap-4 border-foreground bg-card text-sm text-foreground transition duration-200 ease-in-out data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t-2 data-[side=bottom]:data-[starting-style]:translate-y-10 data-[side=bottom]:data-[ending-style]:translate-y-10 data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r-2 data-[side=left]:data-[starting-style]:-translate-x-10 data-[side=left]:data-[ending-style]:-translate-x-10 data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l-2 data-[side=right]:data-[starting-style]:translate-x-10 data-[side=right]:data-[ending-style]:translate-x-10 data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b-2 data-[side=top]:data-[starting-style]:-translate-y-10 data-[side=top]:data-[ending-style]:-translate-y-10 data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
    header: "flex flex-col gap-1.5 border-b-2 border-foreground p-5",
    footer: "mt-auto flex flex-col gap-2 border-t-2 border-foreground p-5",
    title: "font-black uppercase tracking-wide text-foreground",
    description: "text-xs font-semibold text-muted-foreground",
  },
}

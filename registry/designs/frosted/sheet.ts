import type { SlotRecipe } from "../../types"

export const frostedSheetRecipe: SlotRecipe = {
  component: "sheet",
  style: "frosted",
  slots: {
    overlay:
      "fixed inset-0 z-50 bg-black/20 backdrop-blur-sm transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
    content:
      "fixed z-50 flex flex-col gap-4 bg-white/75 dark:bg-neutral-900/75 text-sm text-foreground backdrop-blur-3xl backdrop-saturate-150 shadow-[0_20px_60px_rgba(0,0,0,0.12)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.55)] transition duration-200 ease-in-out data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:rounded-t-2xl data-[side=bottom]:data-[starting-style]:translate-y-10 data-[side=bottom]:data-[ending-style]:translate-y-10 data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:rounded-r-2xl data-[side=left]:data-[starting-style]:-translate-x-10 data-[side=left]:data-[ending-style]:-translate-x-10 data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:rounded-l-2xl data-[side=right]:data-[starting-style]:translate-x-10 data-[side=right]:data-[ending-style]:translate-x-10 data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:rounded-b-2xl data-[side=top]:data-[starting-style]:-translate-y-10 data-[side=top]:data-[ending-style]:-translate-y-10 data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
    header: "flex flex-col gap-1.5 p-5",
    footer: "mt-auto flex flex-col gap-2 p-5",
    title: "font-semibold tracking-tight text-foreground",
    description: "text-sm text-foreground/70",
  },
}

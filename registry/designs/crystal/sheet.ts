import type { SlotRecipe } from "../../types"

export const crystalSheetRecipe: SlotRecipe = {
  component: "sheet",
  style: "crystal",
  slots: {
    overlay:
      "fixed inset-0 z-50 bg-slate-950/25 backdrop-blur-md transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
    content:
      "fixed z-50 flex flex-col gap-4 border-white/65 dark:border-white/22 bg-gradient-to-br from-white/70 via-white/50 to-white/35 dark:from-neutral-900/70 dark:via-neutral-900/55 dark:to-neutral-950/60 text-sm text-foreground dark:text-white backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_24px_64px_rgba(0,0,0,0.2)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_28px_72px_rgba(0,0,0,0.6)] transition duration-200 ease-in-out data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-[starting-style]:translate-y-10 data-[side=bottom]:data-[ending-style]:translate-y-10 data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-[starting-style]:-translate-x-10 data-[side=left]:data-[ending-style]:-translate-x-10 data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-[starting-style]:translate-x-10 data-[side=right]:data-[ending-style]:translate-x-10 data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-[starting-style]:-translate-y-10 data-[side=top]:data-[ending-style]:-translate-y-10 data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
    header: "flex flex-col gap-1.5 p-5",
    footer: "mt-auto flex flex-col gap-2 p-5",
    title: "font-bold tracking-tight",
    description: "text-sm text-foreground/75 dark:text-white/75",
  },
}

import type { SlotRecipe } from "../../types"

export const vanguardSheetRecipe: SlotRecipe = {
  component: "sheet",
  style: "vanguard",
  slots: {
    overlay:
      "fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-xs transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
    content:
      "fixed z-50 flex flex-col gap-4 border-primary/60 bg-white dark:bg-neutral-950 font-mono text-sm text-foreground shadow-[0_0_32px_color-mix(in_oklch,var(--primary),transparent_72%)] transition duration-200 ease-in-out data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t-2 data-[side=bottom]:data-[starting-style]:translate-y-10 data-[side=bottom]:data-[ending-style]:translate-y-10 data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r-2 data-[side=left]:data-[starting-style]:-translate-x-10 data-[side=left]:data-[ending-style]:-translate-x-10 data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l-2 data-[side=right]:data-[starting-style]:translate-x-10 data-[side=right]:data-[ending-style]:translate-x-10 data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b-2 data-[side=top]:data-[starting-style]:-translate-y-10 data-[side=top]:data-[ending-style]:-translate-y-10 data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
    header: "flex flex-col gap-1.5 border-b border-primary/25 p-5",
    footer: "mt-auto flex flex-col gap-2 border-t border-primary/25 p-5",
    title: "text-sm font-bold uppercase tracking-widest text-primary",
    description: "text-xs text-neutral-600 dark:text-primary/75",
  },
}

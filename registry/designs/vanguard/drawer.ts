import type { SlotRecipe } from "../../types"

export const vanguardDrawerRecipe: SlotRecipe = {
  component: "drawer",
  style: "vanguard",
  slots: {
    overlay:
      "fixed inset-0 z-50 min-h-dvh bg-neutral-950/60 backdrop-blur-xs transition-opacity duration-300 select-none data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[swiping]:duration-0",
    handle:
      "relative z-10 flex h-5 w-full shrink-0 cursor-grab items-center justify-center after:block after:h-1 after:w-20 after:bg-primary/60 after:shadow-[0_0_8px_color-mix(in_oklch,var(--primary),transparent_40%)] active:cursor-grabbing",
    popup:
      "group/drawer-popup pointer-events-auto fixed z-50 flex max-h-[85dvh] flex-col border-primary/60 bg-white dark:bg-neutral-950 font-mono text-sm text-foreground shadow-[0_0_32px_color-mix(in_oklch,var(--primary),transparent_72%)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none select-none data-[swipe-direction=down]:inset-x-0 data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:border-t-2 data-[swipe-direction=down]:data-[starting-style]:translate-y-full data-[swipe-direction=down]:data-[ending-style]:translate-y-full data-[swipe-direction=up]:inset-x-0 data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:border-b-2 data-[swipe-direction=up]:data-[starting-style]:-translate-y-full data-[swipe-direction=up]:data-[ending-style]:-translate-y-full data-[swipe-direction=left]:inset-y-0 data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:w-3/4 data-[swipe-direction=left]:max-w-sm data-[swipe-direction=left]:border-r-2 data-[swipe-direction=left]:data-[starting-style]:-translate-x-full data-[swipe-direction=left]:data-[ending-style]:-translate-x-full data-[swipe-direction=right]:inset-y-0 data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:w-3/4 data-[swipe-direction=right]:max-w-sm data-[swipe-direction=right]:border-l-2 data-[swipe-direction=right]:data-[starting-style]:translate-x-full data-[swipe-direction=right]:data-[ending-style]:translate-x-full",
    header: "flex shrink-0 flex-col gap-1 p-5 pb-2 text-center sm:text-left",
    footer: "mt-auto flex shrink-0 flex-col gap-2 p-5 pt-2",
    title: "text-sm font-bold uppercase tracking-widest text-primary",
    description: "text-xs text-balance text-neutral-600 dark:text-primary/75",
  },
}

import type { SlotRecipe } from "../../types"

export const crystalDrawerRecipe: SlotRecipe = {
  component: "drawer",
  style: "crystal",
  slots: {
    overlay:
      "fixed inset-0 z-50 min-h-dvh bg-slate-950/25 backdrop-blur-md transition-opacity duration-300 select-none data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[swiping]:duration-0",
    handle:
      "relative z-10 flex h-4 w-full shrink-0 cursor-grab items-center justify-center after:block after:h-1.5 after:w-24 after:rounded-full after:bg-white/70 dark:after:bg-white/25 active:cursor-grabbing",
    popup:
      "group/drawer-popup pointer-events-auto fixed z-50 flex max-h-[85dvh] flex-col border-white/65 dark:border-white/22 bg-gradient-to-br from-white/70 via-white/50 to-white/35 dark:from-neutral-900/70 dark:via-neutral-900/55 dark:to-neutral-950/60 text-sm text-foreground dark:text-white backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_-20px_60px_rgba(0,0,0,0.18)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_-24px_64px_rgba(0,0,0,0.6)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none select-none data-[swipe-direction=down]:inset-x-0 data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:rounded-t-2xl data-[swipe-direction=down]:border-t data-[swipe-direction=down]:data-[starting-style]:translate-y-full data-[swipe-direction=down]:data-[ending-style]:translate-y-full data-[swipe-direction=up]:inset-x-0 data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:rounded-b-2xl data-[swipe-direction=up]:border-b data-[swipe-direction=up]:data-[starting-style]:-translate-y-full data-[swipe-direction=up]:data-[ending-style]:-translate-y-full data-[swipe-direction=left]:inset-y-0 data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:w-3/4 data-[swipe-direction=left]:max-w-sm data-[swipe-direction=left]:rounded-r-2xl data-[swipe-direction=left]:border-r data-[swipe-direction=left]:data-[starting-style]:-translate-x-full data-[swipe-direction=left]:data-[ending-style]:-translate-x-full data-[swipe-direction=right]:inset-y-0 data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:w-3/4 data-[swipe-direction=right]:max-w-sm data-[swipe-direction=right]:rounded-l-2xl data-[swipe-direction=right]:border-l data-[swipe-direction=right]:data-[starting-style]:translate-x-full data-[swipe-direction=right]:data-[ending-style]:translate-x-full",
    header: "flex shrink-0 flex-col gap-1 p-5 pb-2 text-center sm:text-left",
    footer: "mt-auto flex shrink-0 flex-col gap-2 p-5 pt-2",
    title: "text-base font-bold tracking-tight",
    description: "text-sm text-balance text-foreground/75 dark:text-white/75",
  },
}

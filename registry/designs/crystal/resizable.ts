import type { SlotRecipe } from "../../types"

export const crystalResizableRecipe: SlotRecipe = {
  component: "resizable",
  style: "crystal",
  slots: {
    group:
      "flex h-full w-full overflow-hidden rounded-2xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/40 via-white/20 to-white/10 dark:from-white/12 dark:via-white/6 dark:to-white/4 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_24px_rgba(0,0,0,0.08)] aria-[orientation=vertical]:flex-col",
    handle:
      "relative flex w-px items-center justify-center bg-white/55 dark:bg-white/20 after:absolute after:inset-y-0 after:left-1/2 after:w-2 after:-translate-x-1/2 focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-hidden aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-2 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90",
    handleGrip:
      "z-10 flex h-6 w-1.5 shrink-0 rounded-full border border-white/70 bg-white/65 dark:bg-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]",
  },
}

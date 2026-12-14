import type { SlotRecipe } from "../../types"

export const frostedResizableRecipe: SlotRecipe = {
  component: "resizable",
  style: "frosted",
  slots: {
    group:
      "flex h-full w-full overflow-hidden rounded-2xl bg-white/45 dark:bg-neutral-900/45 backdrop-blur-3xl backdrop-saturate-125 aria-[orientation=vertical]:flex-col",
    handle:
      "relative flex w-px items-center justify-center bg-foreground/10 after:absolute after:inset-y-0 after:left-1/2 after:w-2 after:-translate-x-1/2 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-hidden aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-2 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90",
    handleGrip:
      "z-10 flex h-6 w-1.5 shrink-0 rounded-full bg-foreground/25 transition-colors hover:bg-foreground/45",
  },
}

import type { SlotRecipe } from "../../types"

export const vanguardResizableRecipe: SlotRecipe = {
  component: "resizable",
  style: "vanguard",
  slots: {
    group:
      "flex h-full w-full overflow-hidden rounded-none border border-primary/45 bg-white/90 dark:bg-neutral-950/80 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))] aria-[orientation=vertical]:flex-col",
    handle:
      "relative flex w-px items-center justify-center bg-primary/40 after:absolute after:inset-y-0 after:left-1/2 after:w-2 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-primary focus-visible:outline-hidden aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-2 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90",
    handleGrip:
      "z-10 flex h-6 w-1.5 shrink-0 rounded-none bg-primary/70 hover:bg-primary transition-colors",
  },
}

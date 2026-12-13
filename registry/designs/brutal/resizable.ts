import type { SlotRecipe } from "../../types"

export const brutalResizableRecipe: SlotRecipe = {
  component: "resizable",
  style: "brutal",
  slots: {
    group:
      "flex h-full w-full overflow-hidden rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background shadow-[4px_4px_0_var(--foreground)] aria-[orientation=vertical]:flex-col",
    handle:
      "relative flex w-0.5 items-center justify-center bg-foreground after:absolute after:inset-y-0 after:left-1/2 after:w-2 after:-translate-x-1/2 focus-visible:outline-2 focus-visible:outline-foreground aria-[orientation=horizontal]:h-0.5 aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-2 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90",
    handleGrip:
      "z-10 flex h-6 w-2 shrink-0 rounded-none border-2 border-foreground bg-secondary",
  },
}

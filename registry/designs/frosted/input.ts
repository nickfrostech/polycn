import type { SlotRecipe } from "../../types"

export const frostedInputRecipe: SlotRecipe = {
  component: "input",
  style: "frosted",
  slots: {
    root: "flex h-9 w-full min-w-0 rounded-xl border border-transparent bg-white/55 dark:bg-neutral-900/55 px-3.5 text-sm backdrop-blur-3xl backdrop-saturate-125 text-foreground transition-all outline-none placeholder:text-muted-foreground hover:bg-white/70 dark:hover:bg-neutral-900/70 focus-visible:bg-white/80 dark:focus-visible:bg-neutral-900/80 focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45 aria-invalid:ring-2 aria-invalid:ring-destructive/40",
  },
}

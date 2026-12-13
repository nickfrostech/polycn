import type { SlotRecipe } from "../../types"

export const brutalInputRecipe: SlotRecipe = {
  component: "input",
  style: "brutal",
  slots: {
    root: "flex h-9 w-full min-w-0 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background px-3 text-sm text-foreground font-bold shadow-[3px_3px_0_var(--foreground)] transition-all outline-none placeholder:font-medium placeholder:text-muted-foreground focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5 focus-visible:shadow-[5px_5px_0_var(--foreground)] focus-visible:bg-secondary/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:shadow-[3px_3px_0_var(--destructive)]",
  },
}

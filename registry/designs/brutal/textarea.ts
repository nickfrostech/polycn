import type { SlotRecipe } from "../../types"

export const brutalTextareaRecipe: SlotRecipe = {
  component: "textarea",
  style: "brutal",
  slots: {
    root: "flex field-sizing-content min-h-16 w-full rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background px-3 py-2 text-sm text-foreground font-bold shadow-[3px_3px_0_var(--foreground)] transition-all outline-none placeholder:font-medium placeholder:text-muted-foreground focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5 focus-visible:shadow-[5px_5px_0_var(--foreground)] focus-visible:bg-secondary/20 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:shadow-[3px_3px_0_var(--destructive)]",
  },
}

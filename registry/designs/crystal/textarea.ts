import type { SlotRecipe } from "../../types"

export const crystalTextareaRecipe: SlotRecipe = {
  component: "textarea",
  style: "crystal",
  slots: {
    root: "flex field-sizing-content min-h-16 w-full rounded-xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/40 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 px-3.5 py-2.5 text-sm backdrop-blur-xl backdrop-saturate-150 text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_4px_14px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_16px_rgba(0,0,0,0.3)] transition-all outline-none placeholder:text-foreground/55 dark:placeholder:text-white/50 hover:border-white/80 dark:hover:border-white/35 focus-visible:border-primary/70 focus-visible:from-white/55 focus-visible:to-white/25 dark:focus-visible:from-white/18 dark:focus-visible:to-white/8 focus-visible:ring-3 focus-visible:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-40 aria-invalid:border-destructive/70 aria-invalid:ring-3 aria-invalid:ring-destructive/20",
  },
}

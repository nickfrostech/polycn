import type { SlotRecipe } from "../../types"

export const vanguardTextareaRecipe: SlotRecipe = {
  component: "textarea",
  style: "vanguard",
  slots: {
    root: "flex field-sizing-content min-h-16 w-full rounded-none border border-primary/50 bg-white/90 dark:bg-neutral-950/80 px-3 py-2 font-mono text-xs text-foreground tracking-wide [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))] transition-all outline-none placeholder:uppercase placeholder:text-xs placeholder:tracking-widest placeholder:text-primary/50 hover:border-primary/80 focus-visible:border-primary focus-visible:bg-primary/5 dark:focus-visible:bg-primary/10 focus-visible:shadow-[0_0_16px_color-mix(in_oklch,var(--primary),transparent_65%),inset_0_0_10px_color-mix(in_oklch,var(--primary),transparent_82%)] disabled:cursor-not-allowed disabled:opacity-30 aria-invalid:border-destructive aria-invalid:shadow-[0_0_12px_color-mix(in_oklch,var(--destructive),transparent_65%)]",
  },
}

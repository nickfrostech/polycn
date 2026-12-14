import type { SlotRecipe } from "../../types"

export const vanguardInputRecipe: SlotRecipe = {
  component: "input",
  style: "vanguard",
  slots: {
    root: "flex h-9 w-full min-w-0 rounded-none border border-primary/50 bg-white/90 dark:bg-neutral-950/80 px-3 font-mono text-xs text-foreground tracking-wide [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))] transition-all outline-none placeholder:uppercase placeholder:text-xs placeholder:tracking-widest placeholder:text-primary/50 hover:border-primary/80 focus-visible:border-primary focus-visible:bg-primary/5 dark:focus-visible:bg-primary/10 focus-visible:shadow-[0_0_16px_color-mix(in_oklch,var(--primary),transparent_65%),inset_0_0_10px_color-mix(in_oklch,var(--primary),transparent_82%)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-30 aria-invalid:border-destructive aria-invalid:shadow-[0_0_12px_color-mix(in_oklch,var(--destructive),transparent_65%)]",
  },
}

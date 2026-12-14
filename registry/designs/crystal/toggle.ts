import type { VariantRecipe } from "../../types"

export const crystalToggleRecipe: VariantRecipe = {
  component: "toggle",
  style: "crystal",
  base: "group/toggle inline-flex items-center justify-center gap-1 rounded-xl border text-sm font-medium whitespace-nowrap backdrop-blur-xl backdrop-saturate-150 transition-all outline-none focus-visible:ring-3 focus-visible:ring-primary/25 disabled:pointer-events-none disabled:opacity-40 aria-pressed:bg-gradient-to-br aria-pressed:from-primary/40 aria-pressed:via-primary/25 aria-pressed:to-primary/15 aria-pressed:text-primary dark:aria-pressed:text-white aria-pressed:border-white/75 dark:aria-pressed:border-white/35 aria-pressed:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_4px_14px_rgba(0,0,0,0.08)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  variants: {
    variant: {
      default:
        "border-transparent bg-transparent text-foreground/85 hover:bg-white/30 hover:border-white/50 dark:hover:bg-white/10 dark:hover:border-white/20",
      outline:
        "border-white/65 dark:border-white/25 bg-gradient-to-br from-white/45 via-white/25 to-white/10 dark:from-white/14 dark:via-white/8 dark:to-white/4 text-foreground dark:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_4px_14px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_16px_rgba(0,0,0,0.3)] hover:from-white/60 dark:hover:from-white/20",
    },
    size: {
      default: "h-9 min-w-9 px-2.5",
      sm: "h-8 min-w-8 px-2 text-xs rounded-lg",
      lg: "h-10 min-w-10 px-3",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
}

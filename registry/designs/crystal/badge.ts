import type { VariantRecipe } from "../../types"

export const crystalBadgeRecipe: VariantRecipe = {
  component: "badge",
  style: "crystal",
  base: "inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_2px_10px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_12px_rgba(0,0,0,0.3)] [&>svg]:size-3 [&>svg]:pointer-events-none transition-all",
  variants: {
    variant: {
      default:
        "bg-gradient-to-br from-primary/35 via-primary/20 to-primary/10 text-primary border-white/65 dark:from-primary/45 dark:via-primary/25 dark:to-primary/15 dark:text-white dark:border-white/30",
      secondary:
        "bg-gradient-to-br from-white/50 via-white/25 to-white/10 text-foreground border-white/65 dark:from-white/16 dark:via-white/8 dark:to-white/4 dark:text-white dark:border-white/25",
      destructive:
        "bg-gradient-to-br from-destructive/30 via-destructive/20 to-destructive/10 text-destructive border-destructive/45 dark:from-destructive/45 dark:via-destructive/25 dark:text-red-200 dark:border-destructive/50",
      outline:
        "bg-white/20 text-foreground border-white/70 dark:bg-white/6 dark:text-white dark:border-white/30",
      ghost:
        "border-transparent bg-transparent shadow-none dark:shadow-none text-foreground/85 hover:bg-white/25 dark:hover:bg-white/10",
      link: "border-transparent bg-transparent shadow-none dark:shadow-none text-primary underline-offset-4 hover:underline",
    },
  },
  defaultVariants: {
    variant: "default",
  },
}

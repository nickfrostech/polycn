import type { VariantRecipe } from "../../types"

export const frostedBadgeRecipe: VariantRecipe = {
  component: "badge",
  style: "frosted",
  base: "inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2.5 py-0.5 text-xs font-medium whitespace-nowrap backdrop-blur-3xl backdrop-saturate-125 [&>svg]:size-3 [&>svg]:pointer-events-none transition-all",
  variants: {
    variant: {
      default:
        "bg-primary/80 text-primary-foreground hover:bg-primary/90 dark:bg-primary/75",
      secondary:
        "bg-white/55 text-foreground hover:bg-white/70 dark:bg-white/12 dark:text-foreground dark:hover:bg-white/18",
      destructive:
        "bg-destructive/80 text-white hover:bg-destructive/90 dark:bg-destructive/75",
      outline:
        "bg-white/40 border-foreground/10 text-foreground hover:bg-white/60 dark:bg-neutral-900/45 dark:border-white/10",
      ghost:
        "bg-transparent backdrop-blur-none text-foreground/75 hover:bg-white/45 dark:hover:bg-white/10",
      link: "bg-transparent backdrop-blur-none text-primary underline-offset-4 hover:underline",
    },
  },
  defaultVariants: {
    variant: "default",
  },
}

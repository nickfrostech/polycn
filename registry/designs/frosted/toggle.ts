import type { VariantRecipe } from "../../types"

export const frostedToggleRecipe: VariantRecipe = {
  component: "toggle",
  style: "frosted",
  base: "group/toggle inline-flex items-center justify-center gap-1 rounded-xl text-sm font-medium whitespace-nowrap backdrop-blur-3xl backdrop-saturate-125 transition-all outline-none hover:bg-white/60 dark:hover:bg-white/14 focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-45 aria-pressed:bg-primary/80 aria-pressed:text-primary-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  variants: {
    variant: {
      default: "bg-white/40 dark:bg-white/8 text-foreground/85",
      outline:
        "border border-foreground/10 dark:border-white/12 bg-white/50 dark:bg-neutral-900/50 text-foreground",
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

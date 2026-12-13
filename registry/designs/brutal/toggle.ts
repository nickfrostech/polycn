import type { VariantRecipe } from "../../types"

export const brutalToggleRecipe: VariantRecipe = {
  component: "toggle",
  style: "brutal",
  base: "group/toggle inline-flex items-center justify-center gap-1 rounded-[var(--poly-brutal-radius,0px)] border-2 font-black uppercase tracking-wide text-xs whitespace-nowrap transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-foreground/40 disabled:pointer-events-none disabled:opacity-50 aria-pressed:bg-primary aria-pressed:text-primary-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  variants: {
    variant: {
      default: "border-transparent bg-transparent text-foreground",
      outline: "border-foreground bg-background text-foreground",
    },
    size: {
      default: "h-9 min-w-9 px-2.5",
      sm: "h-8 min-w-8 px-2 text-[11px]",
      lg: "h-10 min-w-10 px-3",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
}

import type { VariantRecipe } from "../../types"

export const brutalBadgeRecipe: VariantRecipe = {
  component: "badge",
  style: "brutal",
  base: "inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden border-2 border-foreground px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider whitespace-nowrap rounded-[var(--poly-brutal-radius,0px)] [&>svg]:size-3 [&>svg]:pointer-events-none transition-all",
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground",
      secondary: "bg-secondary text-secondary-foreground",
      destructive: "bg-destructive text-destructive-foreground",
      outline: "bg-background text-foreground",
      ghost: "border-dashed bg-transparent text-foreground",
      link: "border-transparent bg-transparent text-foreground underline-offset-4 hover:underline",
    },
  },
  defaultVariants: {
    variant: "default",
  },
}

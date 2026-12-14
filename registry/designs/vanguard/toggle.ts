import type { VariantRecipe } from "../../types"

export const vanguardToggleRecipe: VariantRecipe = {
  component: "toggle",
  style: "vanguard",
  base: "group/toggle inline-flex items-center justify-center gap-1 rounded-none border font-mono text-xs uppercase tracking-widest whitespace-nowrap [clip-path:polygon(0_0,calc(100%-5px)_0,100%_5px,100%_100%,5px_100%,0_calc(100%-5px))] transition-all outline-none hover:border-primary/80 hover:bg-primary/15 focus-visible:border-primary disabled:pointer-events-none disabled:opacity-30 aria-pressed:border-primary aria-pressed:bg-primary/20 aria-pressed:text-primary aria-pressed:shadow-[inset_0_0_10px_color-mix(in_oklch,var(--primary),transparent_70%)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  variants: {
    variant: {
      default:
        "border-transparent bg-transparent text-foreground/80 dark:text-primary/75",
      outline: "border-primary/50 bg-primary/5 text-primary",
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

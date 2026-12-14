import type { VariantRecipe } from "../../types"

export const vanguardBadgeRecipe: VariantRecipe = {
  component: "badge",
  style: "vanguard",
  base: "inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-none border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest whitespace-nowrap [clip-path:polygon(0_0,calc(100%-5px)_0,100%_5px,100%_100%,5px_100%,0_calc(100%-5px))] [&>svg]:size-3 [&>svg]:pointer-events-none transition-all",
  variants: {
    variant: {
      default:
        "border-primary/60 bg-primary/15 text-primary shadow-[inset_0_0_8px_color-mix(in_oklch,var(--primary),transparent_75%)]",
      secondary:
        "border-secondary/60 bg-secondary/20 text-secondary-foreground",
      destructive:
        "border-destructive/60 bg-destructive/15 text-destructive shadow-[inset_0_0_8px_color-mix(in_oklch,var(--destructive),transparent_75%)]",
      outline: "border-primary/40 bg-transparent text-primary",
      ghost: "border-transparent bg-transparent text-primary/75",
      link: "border-transparent bg-transparent text-primary underline-offset-4 hover:underline",
    },
  },
  defaultVariants: {
    variant: "default",
  },
}

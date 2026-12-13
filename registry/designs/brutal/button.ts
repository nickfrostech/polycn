import type { VariantRecipe } from "../../types"

export const brutalButtonRecipe: VariantRecipe = {
  component: "button",
  style: "brutal",
  base: "group/button inline-flex shrink-0 items-center justify-center border-2 border-foreground font-black uppercase tracking-wide whitespace-nowrap transition-all outline-none select-none rounded-[var(--poly-brutal-radius,0px)] shadow-[3px_3px_0_var(--foreground)] hover:shadow-[5px_5px_0_var(--foreground)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_var(--foreground)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:brightness-110",
      outline: "bg-background text-foreground hover:bg-muted",
      secondary: "bg-secondary text-secondary-foreground hover:brightness-110",
      ghost:
        "border-transparent shadow-none hover:border-foreground hover:shadow-[3px_3px_0_var(--foreground)]",
      destructive:
        "bg-destructive text-destructive-foreground hover:brightness-110",
      link: "border-none shadow-none text-foreground underline-offset-4 hover:underline",
    },
    size: {
      default: "h-8 gap-1.5 px-3 text-xs",
      xs: "h-6 gap-1 px-2 text-[10px] [&_svg:not([class*='size-'])]:size-3",
      sm: "h-7 gap-1 px-2.5 text-[11px] [&_svg:not([class*='size-'])]:size-3.5",
      lg: "h-9 gap-2 px-4 text-xs tracking-wider",
      icon: "size-8",
      "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
      "icon-sm": "size-7",
      "icon-lg": "size-9",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
}


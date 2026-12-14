import type { VariantRecipe } from "../../types"

export const vanguardButtonRecipe: VariantRecipe = {
  component: "button",
  style: "vanguard",
  base: "group/button relative inline-flex shrink-0 items-center justify-center font-mono uppercase tracking-widest whitespace-nowrap transition-all outline-none select-none border border-primary/50 bg-primary/10 text-primary hover:border-primary hover:bg-primary/20 hover:shadow-[0_0_14px_color-mix(in_oklch,var(--primary),transparent_60%)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-30 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  variants: {
    variant: {
      default:
        "bg-primary/15 text-primary border-primary/60 shadow-[inset_0_0_12px_color-mix(in_oklch,var(--primary),transparent_75%)]",
      outline:
        "bg-transparent text-primary border-primary/40 hover:bg-primary/10 hover:border-primary/70",
      secondary:
        "bg-secondary/20 text-secondary-foreground border-secondary/50 hover:border-secondary hover:shadow-[0_0_12px_color-mix(in_oklch,var(--secondary),transparent_60%)]",
      ghost:
        "border-transparent text-foreground/80 hover:border-primary/40 hover:bg-primary/10",
      destructive:
        "bg-destructive/15 text-destructive border-destructive/60 hover:border-destructive hover:shadow-[0_0_14px_color-mix(in_oklch,var(--destructive),transparent_60%)]",
      link: "border-none text-primary underline-offset-4 hover:underline",
    },
    size: {
      default:
        "h-8 gap-1.5 px-3 text-xs [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,6px_100%,0_calc(100%-6px))]",
      xs: "h-6 gap-1 px-2 text-[10px] [clip-path:polygon(0_0,calc(100%-4px)_0,100%_4px,100%_100%,4px_100%,0_calc(100%-4px))] [&_svg:not([class*='size-'])]:size-3",
      sm: "h-7 gap-1 px-2.5 text-[11px] [clip-path:polygon(0_0,calc(100%-5px)_0,100%_5px,100%_100%,5px_100%,0_calc(100%-5px))] [&_svg:not([class*='size-'])]:size-3.5",
      lg: "h-9 gap-2 px-4 text-xs [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]",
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


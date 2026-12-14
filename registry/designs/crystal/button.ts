import type { VariantRecipe } from "../../types"

export const crystalButtonRecipe: VariantRecipe = {
  component: "button",
  style: "crystal",
  base: "group/button relative inline-flex shrink-0 items-center justify-center rounded-xl border font-medium whitespace-nowrap transition-all outline-none select-none backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_4px_16px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_20px_rgba(0,0,0,0.35)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  variants: {
    variant: {
      default:
        "bg-gradient-to-br from-primary/35 via-primary/20 to-primary/10 text-primary border-white/60 hover:from-primary/45 hover:via-primary/30 hover:to-primary/15 hover:border-white/80 dark:from-primary/45 dark:via-primary/25 dark:to-primary/15 dark:text-white dark:border-white/30 dark:hover:border-white/45",
      outline:
        "bg-gradient-to-br from-white/45 via-white/25 to-white/10 text-foreground border-white/65 hover:from-white/60 hover:via-white/35 hover:to-white/20 dark:from-white/14 dark:via-white/8 dark:to-white/4 dark:text-white dark:border-white/25 dark:hover:from-white/20 dark:hover:via-white/12",
      secondary:
        "bg-gradient-to-br from-white/35 via-neutral-200/25 to-white/10 text-foreground border-white/50 hover:from-white/50 hover:to-white/20 dark:from-white/12 dark:via-white/6 dark:to-transparent dark:text-foreground dark:border-white/20",
      ghost:
        "border-transparent bg-transparent shadow-none dark:shadow-none text-foreground/85 hover:bg-white/25 hover:border-white/40 dark:hover:bg-white/10 dark:hover:border-white/20",
      destructive:
        "bg-gradient-to-br from-destructive/30 via-destructive/20 to-destructive/10 text-destructive border-destructive/40 hover:from-destructive/40 hover:border-destructive/60 dark:from-destructive/40 dark:via-destructive/25 dark:to-destructive/15 dark:text-red-200 dark:border-destructive/50",
      link: "border-transparent bg-transparent shadow-none dark:shadow-none text-primary underline-offset-4 hover:underline",
    },
    size: {
      default: "h-8 gap-1.5 px-3 text-sm",
      xs: "h-6 gap-1 px-2 text-xs rounded-lg [&_svg:not([class*='size-'])]:size-3",
      sm: "h-7 gap-1 px-2.5 text-[0.8rem] rounded-lg [&_svg:not([class*='size-'])]:size-3.5",
      lg: "h-9 gap-2 px-4 text-sm rounded-xl",
      icon: "size-8 rounded-lg",
      "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
      "icon-sm": "size-7 rounded-lg",
      "icon-lg": "size-9 rounded-xl",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
}


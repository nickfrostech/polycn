import type { VariantRecipe } from "../../types"

export const frostedButtonRecipe: VariantRecipe = {
  component: "button",
  style: "frosted",
  base: "group/button inline-flex shrink-0 items-center justify-center rounded-xl border border-transparent font-medium whitespace-nowrap transition-all outline-none select-none backdrop-blur-3xl backdrop-saturate-125 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  variants: {
    variant: {
      default:
        "bg-primary/80 text-primary-foreground hover:bg-primary/90 dark:bg-primary/75 dark:hover:bg-primary/85",
      outline:
        "bg-white/45 text-foreground border-foreground/10 hover:bg-white/65 dark:bg-neutral-900/45 dark:text-foreground dark:border-white/10 dark:hover:bg-neutral-800/65",
      secondary:
        "bg-neutral-900/8 text-foreground hover:bg-neutral-900/14 dark:bg-white/10 dark:text-foreground dark:hover:bg-white/16",
      ghost:
        "bg-transparent text-foreground/85 hover:bg-white/45 dark:hover:bg-white/10",
      destructive:
        "bg-destructive/80 text-white hover:bg-destructive/90 dark:bg-destructive/75 dark:hover:bg-destructive/85",
      link: "bg-transparent backdrop-blur-none text-primary underline-offset-4 hover:underline",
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

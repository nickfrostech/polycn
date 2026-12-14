import type { SlotRecipe } from "../../types"

export const crystalInputOtpRecipe: SlotRecipe = {
  component: "input-otp",
  style: "crystal",
  slots: {
    container: "cn-input-otp flex items-center gap-2 has-disabled:opacity-40",
    input: "disabled:cursor-not-allowed",
    group:
      "flex items-center rounded-xl has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20",
    slot: "relative flex size-9 items-center justify-center border-y border-r border-white/60 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/15 dark:from-white/14 dark:via-white/8 dark:to-white/4 text-sm font-medium text-foreground backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_4px_14px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_16px_rgba(0,0,0,0.3)] transition-all outline-none first:rounded-l-xl first:border-l last:rounded-r-xl data-[active=true]:z-10 data-[active=true]:border-primary/70 data-[active=true]:ring-3 data-[active=true]:ring-primary/25 aria-invalid:border-destructive/70",
    caret: "h-4 w-px animate-pulse bg-foreground duration-1000",
    separator:
      "flex items-center text-foreground/60 dark:text-white/60 [&_svg:not([class*='size-'])]:size-4",
  },
}

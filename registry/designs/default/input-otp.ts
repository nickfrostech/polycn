import type { SlotRecipe } from "../../types"

export const defaultInputOtpRecipe: SlotRecipe = {
  component: "input-otp",
  style: "default",
  slots: {
    container: "cn-input-otp flex items-center has-disabled:opacity-50",
    input: "disabled:cursor-not-allowed",
    group:
      "flex items-center rounded-md has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40",
    slot: "relative flex size-9 items-center justify-center border-y border-r border-input text-sm shadow-xs transition-all outline-none first:rounded-l-md first:border-l last:rounded-r-md aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-destructive/40",
    caret: "h-4 w-px animate-pulse bg-foreground duration-1000",
    separator: "flex items-center [&_svg:not([class*='size-'])]:size-4",
  },
}

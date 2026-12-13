import type { SlotRecipe } from "../../types"

export const brutalInputOtpRecipe: SlotRecipe = {
  component: "input-otp",
  style: "brutal",
  slots: {
    container: "cn-input-otp flex items-center gap-2 has-disabled:opacity-50",
    input: "disabled:cursor-not-allowed",
    group:
      "flex items-center shadow-[3px_3px_0_var(--foreground)] has-aria-invalid:shadow-[3px_3px_0_var(--destructive)]",
    slot: "relative flex size-9 items-center justify-center border-y-2 border-r-2 border-foreground bg-background text-sm font-black text-foreground transition-colors outline-none first:border-l-2 data-[active=true]:z-10 data-[active=true]:bg-primary data-[active=true]:text-primary-foreground aria-invalid:border-destructive",
    caret: "h-4 w-0.5 animate-pulse bg-current duration-1000",
    separator:
      "flex items-center text-foreground [&_svg]:stroke-[2.5] [&_svg:not([class*='size-'])]:size-4",
  },
}

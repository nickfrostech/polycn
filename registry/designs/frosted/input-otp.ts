import type { SlotRecipe } from "../../types"

export const frostedInputOtpRecipe: SlotRecipe = {
  component: "input-otp",
  style: "frosted",
  slots: {
    container: "cn-input-otp flex items-center gap-2 has-disabled:opacity-45",
    input: "disabled:cursor-not-allowed",
    group:
      "flex items-center gap-1 rounded-xl has-aria-invalid:ring-2 has-aria-invalid:ring-destructive/40",
    slot: "relative flex size-9 items-center justify-center rounded-xl border border-transparent bg-white/55 dark:bg-neutral-900/55 text-sm font-medium text-foreground backdrop-blur-3xl backdrop-saturate-125 transition-all outline-none data-[active=true]:z-10 data-[active=true]:bg-white/85 dark:data-[active=true]:bg-neutral-900/85 data-[active=true]:ring-2 data-[active=true]:ring-primary/40 aria-invalid:ring-2 aria-invalid:ring-destructive/40",
    caret: "h-4 w-px animate-pulse bg-foreground duration-1000",
    separator:
      "flex items-center text-muted-foreground [&_svg:not([class*='size-'])]:size-4",
  },
}

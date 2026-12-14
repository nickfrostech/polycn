import type { SlotRecipe } from "../../types"

export const vanguardInputOtpRecipe: SlotRecipe = {
  component: "input-otp",
  style: "vanguard",
  slots: {
    container: "cn-input-otp flex items-center gap-2 has-disabled:opacity-35",
    input: "disabled:cursor-not-allowed",
    group: "flex items-center gap-1.5",
    slot: "relative flex size-9 items-center justify-center rounded-none border border-primary/50 bg-white/90 dark:bg-neutral-950/80 font-mono text-sm font-semibold text-foreground [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,6px_100%,0_calc(100%-6px))] transition-all outline-none data-[active=true]:z-10 data-[active=true]:border-primary data-[active=true]:bg-primary/15 data-[active=true]:text-primary data-[active=true]:shadow-[0_0_14px_color-mix(in_oklch,var(--primary),transparent_60%)] aria-invalid:border-destructive",
    caret: "h-4 w-0.5 animate-pulse bg-primary duration-1000",
    separator:
      "flex items-center text-primary/70 [&_svg:not([class*='size-'])]:size-3.5",
  },
}

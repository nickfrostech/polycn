import type { SlotRecipe } from "../../types"

export const vanguardCheckboxRecipe: SlotRecipe = {
  component: "checkbox",
  style: "vanguard",
  slots: {
    root: "peer relative flex size-4 shrink-0 items-center justify-center rounded-none border border-primary/60 bg-white/90 dark:bg-neutral-950/90 [clip-path:polygon(0_0,calc(100%-3px)_0,100%_3px,100%_100%,3px_100%,0_calc(100%-3px))] transition-all outline-none hover:border-primary focus-visible:border-primary focus-visible:shadow-[0_0_10px_color-mix(in_oklch,var(--primary),transparent_55%)] disabled:cursor-not-allowed disabled:opacity-30 data-[checked]:border-primary data-[checked]:bg-primary/20 data-[checked]:text-primary data-[checked]:shadow-[inset_0_0_8px_color-mix(in_oklch,var(--primary),transparent_65%)]",
    indicator:
      "grid place-content-center text-current transition-none [&>svg]:size-3.5 [&>svg]:stroke-[2.5]",
  },
}

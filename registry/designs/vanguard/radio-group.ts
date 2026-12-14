import type { SlotRecipe } from "../../types"

export const vanguardRadioGroupRecipe: SlotRecipe = {
  component: "radio-group",
  style: "vanguard",
  slots: {
    root: "grid w-full gap-3",
    item: "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-none border border-primary/60 bg-white/90 dark:bg-neutral-950/90 [clip-path:polygon(0_0,calc(100%-3px)_0,100%_3px,100%_100%,3px_100%,0_calc(100%-3px))] outline-none transition-all hover:border-primary focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-30 data-[checked]:border-primary data-[checked]:bg-primary/20 data-[checked]:shadow-[inset_0_0_8px_color-mix(in_oklch,var(--primary),transparent_65%)]",
    indicator: "flex size-full items-center justify-center",
    dot: "size-2 rounded-none bg-primary shadow-[0_0_6px_color-mix(in_oklch,var(--primary),transparent_35%)]",
  },
}

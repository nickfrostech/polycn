import type { SlotRecipe } from "../../types"

export const vanguardProgressRecipe: SlotRecipe = {
  component: "progress",
  style: "vanguard",
  slots: {
    root: "flex w-full flex-col gap-1.5 font-mono",
    track:
      "relative h-2 w-full overflow-hidden rounded-none border border-primary/50 bg-primary/10 [clip-path:polygon(0_0,calc(100%-5px)_0,100%_5px,100%_100%,5px_100%,0_calc(100%-5px))]",
    indicator:
      "h-full bg-primary shadow-[0_0_12px_color-mix(in_oklch,var(--primary),transparent_40%)] transition-all duration-300",
    label: "text-[11px] font-bold uppercase tracking-widest text-primary",
    value: "text-[11px] font-bold text-primary/80 tabular-nums",
  },
}

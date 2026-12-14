import type { SlotRecipe } from "../../types"

export const vanguardTooltipRecipe: SlotRecipe = {
  component: "tooltip",
  style: "vanguard",
  slots: {
    content:
      "z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-none border border-primary/70 bg-neutral-950 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-primary shadow-[0_0_14px_color-mix(in_oklch,var(--primary),transparent_65%)] transition-all duration-100 data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    arrow:
      "z-50 size-2 rotate-45 bg-primary/70 data-[side=bottom]:-top-1 data-[side=top]:-bottom-1 data-[side=left]:-right-1 data-[side=right]:-left-1",
  },
}

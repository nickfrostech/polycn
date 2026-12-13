import type { SlotRecipe } from "../../types"

export const brutalTooltipRecipe: SlotRecipe = {
  component: "tooltip",
  style: "brutal",
  slots: {
    content:
      "z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-foreground px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-background transition-all duration-100 data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    arrow:
      "z-50 size-2 rotate-45 bg-foreground data-[side=bottom]:-top-1 data-[side=top]:-bottom-1 data-[side=left]:-right-1 data-[side=right]:-left-1",
  },
}

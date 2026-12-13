import type { SlotRecipe } from "../../types"

export const defaultTooltipRecipe: SlotRecipe = {
  component: "tooltip",
  style: "default",
  slots: {
    content:
      "z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background shadow-sm transition-all duration-100 data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    arrow:
      "z-50 size-2 rotate-45 rounded-[1px] bg-foreground data-[side=bottom]:-top-1 data-[side=top]:-bottom-1 data-[side=left]:-right-1 data-[side=right]:-left-1",
  },
}

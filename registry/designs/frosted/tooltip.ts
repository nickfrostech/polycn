import type { SlotRecipe } from "../../types"

export const frostedTooltipRecipe: SlotRecipe = {
  component: "tooltip",
  style: "frosted",
  slots: {
    content:
      "z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-xl bg-neutral-900/75 dark:bg-white/85 px-3 py-1.5 text-xs font-medium text-white dark:text-neutral-900 backdrop-blur-2xl shadow-[0_6px_20px_rgba(0,0,0,0.16)] transition-all duration-100 data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    arrow:
      "z-50 size-2 rotate-45 rounded-[1px] bg-neutral-900/75 dark:bg-white/85 data-[side=bottom]:-top-1 data-[side=top]:-bottom-1 data-[side=left]:-right-1 data-[side=right]:-left-1",
  },
}

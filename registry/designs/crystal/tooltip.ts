import type { SlotRecipe } from "../../types"

export const crystalTooltipRecipe: SlotRecipe = {
  component: "tooltip",
  style: "crystal",
  slots: {
    content:
      "z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-xl border border-white/65 dark:border-white/25 bg-gradient-to-br from-white/80 via-white/60 to-white/45 dark:from-neutral-900/80 dark:via-neutral-900/65 dark:to-neutral-950/70 px-3 py-1.5 text-xs font-semibold text-foreground dark:text-white backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_rgba(0,0,0,0.14)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_24px_rgba(0,0,0,0.45)] transition-all duration-100 data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    arrow:
      "z-50 size-2 rotate-45 border-white/65 dark:border-white/25 bg-white/75 dark:bg-neutral-900/80 data-[side=bottom]:-top-1 data-[side=top]:-bottom-1 data-[side=left]:-right-1 data-[side=right]:-left-1",
  },
}

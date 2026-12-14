import type { SlotRecipe } from "../../types"

export const crystalAccordionRecipe: SlotRecipe = {
  component: "accordion",
  style: "crystal",
  slots: {
    root: "flex w-full flex-col gap-2",
    item: "rounded-2xl border border-white/65 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/12 dark:from-white/14 dark:via-white/8 dark:to-white/4 px-4 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_8px_24px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_28px_rgba(0,0,0,0.4)] transition-all",
    trigger:
      "group/accordion-trigger relative flex flex-1 items-center justify-between py-3.5 text-left text-sm font-semibold text-foreground dark:text-white transition-all outline-none hover:opacity-85 focus-visible:ring-3 focus-visible:ring-primary/25 aria-disabled:pointer-events-none aria-disabled:opacity-40 **:data-[slot=accordion-trigger-icon]:text-foreground/70 dark:**:data-[slot=accordion-trigger-icon]:text-white/70",
    content: "overflow-hidden text-sm",
    contentInner:
      "pt-0 pb-3.5 text-xs text-foreground/75 dark:text-white/75 leading-relaxed",
  },
}

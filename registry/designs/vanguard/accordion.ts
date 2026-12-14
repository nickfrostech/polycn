import type { SlotRecipe } from "../../types"

export const vanguardAccordionRecipe: SlotRecipe = {
  component: "accordion",
  style: "vanguard",
  slots: {
    root: "flex w-full flex-col gap-2 font-mono",
    item: "rounded-none border border-primary/50 bg-white/90 dark:bg-neutral-950/90 px-4 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))] shadow-[inset_0_0_16px_color-mix(in_oklch,var(--primary),transparent_88%)]",
    trigger:
      "group/accordion-trigger relative flex flex-1 items-center justify-between py-3.5 text-left font-mono text-xs font-bold uppercase tracking-widest text-primary transition-all outline-none hover:brightness-110 aria-disabled:pointer-events-none aria-disabled:opacity-30 **:data-[slot=accordion-trigger-icon]:text-primary",
    content: "overflow-hidden text-xs",
    contentInner:
      "border-t border-primary/20 pt-2.5 pb-3.5 text-xs text-neutral-600 dark:text-primary/75 leading-relaxed",
  },
}

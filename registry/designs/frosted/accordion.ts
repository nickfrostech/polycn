import type { SlotRecipe } from "../../types"

export const frostedAccordionRecipe: SlotRecipe = {
  component: "accordion",
  style: "frosted",
  slots: {
    root: "flex w-full flex-col gap-2",
    item: "rounded-2xl bg-white/55 dark:bg-neutral-900/55 px-4 backdrop-blur-3xl backdrop-saturate-125 shadow-[0_4px_20px_rgba(0,0,0,0.04)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.3)] transition-all",
    trigger:
      "group/accordion-trigger relative flex flex-1 items-center justify-between py-3.5 text-left text-sm font-semibold text-foreground transition-all outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-primary/40 aria-disabled:pointer-events-none aria-disabled:opacity-45 **:data-[slot=accordion-trigger-icon]:text-foreground/60",
    content: "overflow-hidden text-sm",
    contentInner: "pt-0 pb-3.5 text-xs text-foreground/70 leading-relaxed",
  },
}

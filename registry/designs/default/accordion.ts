import type { SlotRecipe } from "../../types"

export const defaultAccordionRecipe: SlotRecipe = {
  component: "accordion",
  style: "default",
  slots: {
    root: "flex w-full flex-col",
    item: "not-last:border-b border-border",
    trigger:
      "group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent py-3.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
    content: "overflow-hidden text-sm",
    contentInner:
      "pt-0 pb-3.5 text-muted-foreground [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
  },
}

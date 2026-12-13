import type { SlotRecipe } from "../../types"

export const brutalCalendarRecipe: SlotRecipe = {
  component: "calendar",
  style: "brutal",
  slots: {
    root: "group/calendar rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background p-3 shadow-[4px_4px_0_var(--foreground)] [--cell-radius:0px] [--cell-size:--spacing(8)] in-data-[slot=card-content]:border-0 in-data-[slot=card-content]:shadow-none in-data-[slot=popover-content]:border-0 in-data-[slot=popover-content]:shadow-none",
    weekday:
      "flex-1 rounded-none text-[0.75rem] font-black uppercase text-foreground select-none",
    today:
      "rounded-none bg-secondary text-foreground font-black",
    outside: "text-muted-foreground/60",
    rangeStart:
      "relative isolate z-0 rounded-none bg-secondary after:absolute after:inset-y-0 after:right-0 after:w-4 after:bg-secondary",
    rangeEnd:
      "relative isolate z-0 rounded-none bg-secondary after:absolute after:inset-y-0 after:left-0 after:w-4 after:bg-secondary",
    dayButton:
      "relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 rounded-none border-0 shadow-none hover:translate-x-0 hover:translate-y-0 hover:shadow-none hover:bg-secondary leading-none font-bold group-data-[focused=true]/day:outline-2 group-data-[focused=true]/day:outline-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:bg-secondary data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground [&>span]:text-xs [&>span]:opacity-70",
  },
}

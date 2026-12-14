import type { SlotRecipe } from "../../types"

export const vanguardCalendarRecipe: SlotRecipe = {
  component: "calendar",
  style: "vanguard",
  slots: {
    root: "group/calendar rounded-none border border-primary/45 bg-white/90 dark:bg-neutral-950/85 p-3 font-mono [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))] [--cell-radius:0px] [--cell-size:--spacing(8)] in-data-[slot=card-content]:border-0 in-data-[slot=card-content]:[clip-path:none] in-data-[slot=popover-content]:border-0 in-data-[slot=popover-content]:[clip-path:none]",
    weekday:
      "flex-1 rounded-none font-mono text-[10px] font-semibold uppercase tracking-widest text-primary/75 select-none",
    today:
      "rounded-none bg-primary/15 text-primary font-semibold",
    outside: "text-muted-foreground/45",
    rangeStart:
      "relative isolate z-0 rounded-none bg-primary/20 after:absolute after:inset-y-0 after:right-0 after:w-4 after:bg-primary/20",
    rangeEnd:
      "relative isolate z-0 rounded-none bg-primary/20 after:absolute after:inset-y-0 after:left-0 after:w-4 after:bg-primary/20",
    dayButton:
      "relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 rounded-none border-0 [clip-path:none] font-mono text-xs leading-none font-normal group-data-[focused=true]/day:ring-1 group-data-[focused=true]/day:ring-primary data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:bg-primary/15 data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground [&>span]:text-[10px] [&>span]:opacity-70",
  },
}

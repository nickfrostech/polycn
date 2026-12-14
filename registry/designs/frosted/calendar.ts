import type { SlotRecipe } from "../../types"

export const frostedCalendarRecipe: SlotRecipe = {
  component: "calendar",
  style: "frosted",
  slots: {
    root: "group/calendar rounded-2xl bg-white/55 dark:bg-neutral-900/55 p-3 backdrop-blur-3xl backdrop-saturate-125 [--cell-radius:var(--radius-lg)] [--cell-size:--spacing(8)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
    weekday:
      "flex-1 rounded-(--cell-radius) text-[0.75rem] font-medium text-muted-foreground select-none",
    today:
      "rounded-(--cell-radius) bg-white/70 dark:bg-white/12 text-foreground data-[selected=true]:rounded-none",
    outside: "text-muted-foreground/60 aria-selected:text-muted-foreground",
    rangeStart:
      "relative isolate z-0 rounded-l-(--cell-radius) bg-primary/15 after:absolute after:inset-y-0 after:right-0 after:w-4 after:bg-primary/15",
    rangeEnd:
      "relative isolate z-0 rounded-r-(--cell-radius) bg-primary/15 after:absolute after:inset-y-0 after:left-0 after:w-4 after:bg-primary/15",
    dayButton:
      "relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 border-0 leading-none font-normal group-data-[focused=true]/day:ring-2 group-data-[focused=true]/day:ring-primary/40 data-[range-end=true]:rounded-(--cell-radius) data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-primary/15 data-[range-start=true]:rounded-(--cell-radius) data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground [&>span]:text-xs [&>span]:opacity-70",
  },
}

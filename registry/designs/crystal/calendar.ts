import type { SlotRecipe } from "../../types"

export const crystalCalendarRecipe: SlotRecipe = {
  component: "calendar",
  style: "crystal",
  slots: {
    root: "group/calendar rounded-2xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/45 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 p-3 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_24px_rgba(0,0,0,0.08)] [--cell-radius:var(--radius-lg)] [--cell-size:--spacing(8)] in-data-[slot=card-content]:border-0 in-data-[slot=card-content]:bg-none in-data-[slot=card-content]:shadow-none in-data-[slot=popover-content]:border-0 in-data-[slot=popover-content]:bg-none in-data-[slot=popover-content]:shadow-none",
    weekday:
      "flex-1 rounded-(--cell-radius) text-[0.75rem] font-medium text-foreground/65 dark:text-white/60 select-none",
    today:
      "rounded-(--cell-radius) bg-white/55 dark:bg-white/15 text-foreground data-[selected=true]:rounded-none",
    outside: "text-foreground/40 dark:text-white/40",
    rangeStart:
      "relative isolate z-0 rounded-l-(--cell-radius) bg-primary/18 after:absolute after:inset-y-0 after:right-0 after:w-4 after:bg-primary/18",
    rangeEnd:
      "relative isolate z-0 rounded-r-(--cell-radius) bg-primary/18 after:absolute after:inset-y-0 after:left-0 after:w-4 after:bg-primary/18",
    dayButton:
      "relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 border-0 leading-none font-normal group-data-[focused=true]/day:ring-3 group-data-[focused=true]/day:ring-primary/25 data-[range-end=true]:rounded-(--cell-radius) data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-primary/18 data-[range-start=true]:rounded-(--cell-radius) data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground [&>span]:text-xs [&>span]:opacity-70",
  },
}

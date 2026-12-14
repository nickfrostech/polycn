import type { SlotRecipe } from "../../types"

export const frostedChartRecipe: SlotRecipe = {
  component: "chart",
  style: "frosted",
  slots: {
    container:
      "flex aspect-video justify-center rounded-2xl bg-white/45 dark:bg-neutral-900/45 p-3 backdrop-blur-3xl text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-foreground/10 [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-surface]:outline-hidden",
    tooltip:
      "grid min-w-32 items-start gap-1.5 rounded-xl border border-transparent bg-white/80 dark:bg-neutral-900/80 px-3 py-2 text-xs backdrop-blur-3xl shadow-xl",
    legend: "flex items-center justify-center gap-4",
  },
}

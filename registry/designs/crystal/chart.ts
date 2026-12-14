import type { SlotRecipe } from "../../types"

export const crystalChartRecipe: SlotRecipe = {
  component: "chart",
  style: "crystal",
  slots: {
    container:
      "flex aspect-video justify-center rounded-2xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/40 via-white/20 to-white/10 dark:from-white/12 dark:via-white/6 dark:to-white/4 p-3 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_24px_rgba(0,0,0,0.08)] text-xs [&_.recharts-cartesian-axis-tick_text]:fill-foreground/70 [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-white/40 [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-surface]:outline-hidden",
    tooltip:
      "grid min-w-32 items-start gap-1.5 rounded-xl border border-white/65 dark:border-white/20 bg-gradient-to-br from-white/80 via-white/65 to-white/50 dark:from-neutral-900/85 dark:via-neutral-900/75 dark:to-neutral-900/65 px-3 py-2 text-xs backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_28px_rgba(0,0,0,0.14)]",
    legend: "flex items-center justify-center gap-4",
  },
}

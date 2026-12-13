import type { SlotRecipe } from "../../types"

export const brutalChartRecipe: SlotRecipe = {
  component: "chart",
  style: "brutal",
  slots: {
    container:
      "flex aspect-video justify-center rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background p-3 shadow-[4px_4px_0_var(--foreground)] text-xs font-bold [&_.recharts-cartesian-axis-tick_text]:fill-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-foreground/20 [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-surface]:outline-hidden",
    tooltip:
      "grid min-w-32 items-start gap-1.5 rounded-none border-2 border-foreground bg-background px-2.5 py-1.5 text-xs font-bold shadow-[3px_3px_0_var(--foreground)]",
    legend: "flex items-center justify-center gap-4 font-bold uppercase",
  },
}

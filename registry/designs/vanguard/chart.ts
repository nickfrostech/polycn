import type { SlotRecipe } from "../../types"

export const vanguardChartRecipe: SlotRecipe = {
  component: "chart",
  style: "vanguard",
  slots: {
    container:
      "flex aspect-video justify-center rounded-none border border-primary/45 bg-white/90 dark:bg-neutral-950/85 p-3 font-mono text-[11px] [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))] [&_.recharts-cartesian-axis-tick_text]:fill-primary/75 [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-primary/20 [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-surface]:outline-hidden",
    tooltip:
      "grid min-w-32 items-start gap-1.5 rounded-none border border-primary/55 bg-white/95 dark:bg-neutral-950/95 px-2.5 py-1.5 font-mono text-[11px] [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,6px_100%,0_calc(100%-6px))] shadow-[0_0_16px_color-mix(in_oklch,var(--primary),transparent_75%)]",
    legend:
      "flex items-center justify-center gap-4 font-mono text-[11px] uppercase tracking-wider",
  },
}

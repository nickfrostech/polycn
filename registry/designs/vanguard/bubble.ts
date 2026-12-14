import type { SlotRecipe } from "../../types"

export const vanguardBubbleRecipe: SlotRecipe = {
  component: "bubble",
  style: "vanguard",
  slots: {
    base: "w-fit max-w-full rounded-none border px-3.5 py-2 font-mono text-xs leading-relaxed [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]",
    user: "border-primary bg-primary/20 text-foreground",
    assistant:
      "border-primary/45 bg-white/90 dark:bg-neutral-950/85 text-foreground",
    system:
      "border-dashed border-primary/35 bg-primary/5 text-[11px] uppercase tracking-wider text-primary/80",
  },
}

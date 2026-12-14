import type { SlotRecipe } from "../../types"

export const crystalBubbleRecipe: SlotRecipe = {
  component: "bubble",
  style: "crystal",
  slots: {
    base: "w-fit max-w-full rounded-2xl border px-3.5 py-2 text-sm leading-relaxed backdrop-blur-xl backdrop-saturate-150",
    user: "border-primary/60 bg-gradient-to-br from-primary/90 to-primary/75 text-primary-foreground rounded-br-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_4px_14px_rgba(0,0,0,0.12)]",
    assistant:
      "border-white/60 dark:border-white/20 bg-gradient-to-br from-white/55 via-white/35 to-white/20 dark:from-white/14 dark:via-white/8 dark:to-white/4 text-foreground rounded-bl-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_4px_14px_rgba(0,0,0,0.06)]",
    system:
      "border-white/45 dark:border-white/15 bg-white/25 dark:bg-white/6 text-xs text-foreground/70",
  },
}

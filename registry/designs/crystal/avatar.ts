import type { SlotRecipe } from "../../types"

export const crystalAvatarRecipe: SlotRecipe = {
  component: "avatar",
  style: "crystal",
  slots: {
    root: "relative flex size-9 shrink-0 overflow-hidden rounded-full border border-white/70 dark:border-white/25 bg-gradient-to-br from-white/50 via-white/25 to-white/10 dark:from-white/16 dark:via-white/8 dark:to-white/4 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_4px_14px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_16px_rgba(0,0,0,0.4)]",
    image: "aspect-square size-full object-cover",
    fallback:
      "flex size-full items-center justify-center rounded-full bg-gradient-to-br from-white/45 to-white/15 dark:from-white/15 dark:to-white/5 text-xs font-semibold text-foreground dark:text-white",
  },
}

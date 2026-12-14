import type { SlotRecipe } from "../../types"

export const frostedAvatarRecipe: SlotRecipe = {
  component: "avatar",
  style: "frosted",
  slots: {
    root: "relative flex size-9 shrink-0 overflow-hidden rounded-full bg-white/55 dark:bg-neutral-900/55 backdrop-blur-3xl backdrop-saturate-125 shadow-[0_4px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_18px_rgba(0,0,0,0.35)]",
    image: "aspect-square size-full object-cover",
    fallback:
      "flex size-full items-center justify-center rounded-full bg-white/60 dark:bg-white/10 text-xs font-semibold text-foreground/80",
  },
}

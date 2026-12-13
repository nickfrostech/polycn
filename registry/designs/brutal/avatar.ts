import type { SlotRecipe } from "../../types"

export const brutalAvatarRecipe: SlotRecipe = {
  component: "avatar",
  style: "brutal",
  slots: {
    root: "relative flex size-9 shrink-0 overflow-hidden rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-secondary",
    image: "aspect-square size-full object-cover",
    fallback:
      "flex size-full items-center justify-center bg-primary text-xs font-black uppercase text-primary-foreground",
  },
}

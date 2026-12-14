import type { SlotRecipe } from "../../types"

export const vanguardAvatarRecipe: SlotRecipe = {
  component: "avatar",
  style: "vanguard",
  slots: {
    root: "group/avatar relative flex size-9 shrink-0 overflow-hidden rounded-none border border-primary/60 bg-card dark:bg-neutral-950/90 [clip-path:polygon(0_0,calc(100%-7px)_0,100%_7px,100%_100%,7px_100%,0_calc(100%-7px))] data-[size=lg]:size-11 data-[size=sm]:size-7",
    image: "aspect-square size-full object-cover",
    fallback:
      "flex size-full items-center justify-center bg-primary/15 font-mono text-xs font-bold uppercase tracking-wider text-primary",
  },
}

import type { SlotRecipe } from "../../types"

export const crystalSeparatorRecipe: SlotRecipe = {
  component: "separator",
  style: "crystal",
  slots: {
    root: "shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=horizontal]:bg-gradient-to-r data-[orientation=horizontal]:from-transparent data-[orientation=horizontal]:via-white/80 data-[orientation=horizontal]:to-transparent dark:data-[orientation=horizontal]:via-white/30 data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch data-[orientation=vertical]:bg-gradient-to-b data-[orientation=vertical]:from-transparent data-[orientation=vertical]:via-white/80 data-[orientation=vertical]:to-transparent dark:data-[orientation=vertical]:via-white/30",
  },
}

import type { SlotRecipe } from "../../types"

export const frostedSwitchRecipe: SlotRecipe = {
  component: "switch",
  style: "frosted",
  slots: {
    root: "peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent backdrop-blur-2xl transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary/40 data-[size=default]:h-[20px] data-[size=default]:w-[36px] data-[size=sm]:h-[16px] data-[size=sm]:w-[28px] data-[checked]:bg-primary/85 data-[unchecked]:bg-white/55 dark:data-[unchecked]:bg-white/14 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-45",
    thumb:
      "pointer-events-none block rounded-full bg-white shadow-xs transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-[checked]:translate-x-[17px] group-data-[size=sm]/switch:data-[checked]:translate-x-[13px] group-data-[size=default]/switch:data-[unchecked]:translate-x-0.5 group-data-[size=sm]/switch:data-[unchecked]:translate-x-0.5",
  },
}

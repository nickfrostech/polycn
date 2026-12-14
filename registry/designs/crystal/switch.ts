import type { SlotRecipe } from "../../types"

export const crystalSwitchRecipe: SlotRecipe = {
  component: "switch",
  style: "crystal",
  slots: {
    root: "peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-white/65 dark:border-white/25 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_10px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_2px_12px_rgba(0,0,0,0.35)] transition-all outline-none focus-visible:ring-3 focus-visible:ring-primary/25 data-[size=default]:h-[22px] data-[size=default]:w-[38px] data-[size=sm]:h-[17px] data-[size=sm]:w-[30px] data-[checked]:bg-gradient-to-r data-[checked]:from-primary/70 data-[checked]:to-primary/45 data-[unchecked]:bg-gradient-to-br data-[unchecked]:from-white/45 data-[unchecked]:to-white/15 dark:data-[unchecked]:from-white/14 dark:data-[unchecked]:to-white/4 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40",
    thumb:
      "pointer-events-none block rounded-full border border-white/80 bg-white/95 shadow-[0_2px_6px_rgba(0,0,0,0.16)] transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-[checked]:translate-x-[17px] group-data-[size=sm]/switch:data-[checked]:translate-x-[13px] group-data-[size=default]/switch:data-[unchecked]:translate-x-0.5 group-data-[size=sm]/switch:data-[unchecked]:translate-x-0.5",
  },
}

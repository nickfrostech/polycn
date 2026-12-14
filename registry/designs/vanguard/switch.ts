import type { SlotRecipe } from "../../types"

export const vanguardSwitchRecipe: SlotRecipe = {
  component: "switch",
  style: "vanguard",
  slots: {
    root: "peer group/switch relative inline-flex shrink-0 items-center rounded-none border border-primary/50 bg-primary/10 [clip-path:polygon(0_0,calc(100%-5px)_0,100%_5px,100%_100%,5px_100%,0_calc(100%-5px))] transition-all outline-none focus-visible:border-primary focus-visible:shadow-[0_0_12px_color-mix(in_oklch,var(--primary),transparent_55%)] data-[size=default]:h-[20px] data-[size=default]:w-[38px] data-[size=sm]:h-[16px] data-[size=sm]:w-[30px] data-[checked]:border-primary data-[checked]:bg-primary/20 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-30",
    thumb:
      "pointer-events-none block rounded-none bg-primary/60 transition-transform group-data-[size=default]/switch:size-3.5 group-data-[size=sm]/switch:size-2.5 group-data-[size=default]/switch:data-[checked]:translate-x-[20px] group-data-[size=default]/switch:data-[checked]:bg-primary group-data-[size=default]/switch:data-[checked]:shadow-[0_0_8px_color-mix(in_oklch,var(--primary),transparent_35%)] group-data-[size=sm]/switch:data-[checked]:translate-x-[16px] group-data-[size=sm]/switch:data-[checked]:bg-primary group-data-[size=default]/switch:data-[unchecked]:translate-x-0.5 group-data-[size=sm]/switch:data-[unchecked]:translate-x-0.5",
  },
}

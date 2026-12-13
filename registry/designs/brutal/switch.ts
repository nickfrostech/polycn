import type { SlotRecipe } from "../../types"

export const brutalSwitchRecipe: SlotRecipe = {
  component: "switch",
  style: "brutal",
  slots: {
    root: "peer group/switch relative inline-flex shrink-0 items-center rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground transition-colors outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 data-[size=default]:h-[22px] data-[size=default]:w-[40px] data-[size=sm]:h-[18px] data-[size=sm]:w-[32px] data-[checked]:bg-primary data-[unchecked]:bg-background data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
    thumb:
      "pointer-events-none block rounded-[var(--poly-brutal-radius,0px)] transition-transform group-data-[size=default]/switch:size-3.5 group-data-[size=sm]/switch:size-2.5 group-data-[size=default]/switch:data-[checked]:translate-x-[20px] group-data-[size=sm]/switch:data-[checked]:translate-x-[16px] data-[checked]:bg-primary-foreground data-[unchecked]:translate-x-0.5 data-[unchecked]:bg-foreground",
  },
}

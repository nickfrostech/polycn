import type { SlotRecipe } from "../../types"

export const vanguardMessageRecipe: SlotRecipe = {
  component: "message",
  style: "vanguard",
  slots: {
    root: "group/message flex w-full items-start gap-2.5",
    avatar:
      "flex size-7 shrink-0 items-center justify-center rounded-none border border-primary/55 bg-primary/15 font-mono text-[11px] font-semibold uppercase text-primary [clip-path:polygon(0_0,calc(100%-5px)_0,100%_5px,100%_100%,5px_100%,0_calc(100%-5px))]",
    content: "flex min-w-0 flex-1 flex-col gap-1",
    actions: "flex items-center gap-1 text-primary/70",
    timestamp: "font-mono text-[10px] uppercase tracking-widest text-primary/60",
  },
}

import type { SlotRecipe } from "../../types"

export const crystalNativeSelectRecipe: SlotRecipe = {
  component: "native-select",
  style: "crystal",
  slots: {
    wrapper: "group/native-select relative w-fit has-[select:disabled]:opacity-40",
    select:
      "h-9 w-full min-w-0 appearance-none rounded-xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/40 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 py-1 pr-8 pl-3.5 text-sm text-foreground backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_4px_14px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_16px_rgba(0,0,0,0.3)] transition-all outline-none select-none hover:border-white/80 dark:hover:border-white/35 focus-visible:border-primary/70 focus-visible:from-white/55 focus-visible:to-white/25 dark:focus-visible:from-white/18 dark:focus-visible:to-white/8 focus-visible:ring-3 focus-visible:ring-primary/25 disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:border-destructive/70 aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=sm]:h-8",
    icon: "pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-foreground/60 dark:text-white/60 select-none",
    option: "bg-[Canvas] text-[CanvasText]",
    optgroup: "bg-[Canvas] text-[CanvasText]",
  },
}

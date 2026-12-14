import type { SlotRecipe } from "../../types"

export const frostedNativeSelectRecipe: SlotRecipe = {
  component: "native-select",
  style: "frosted",
  slots: {
    wrapper: "group/native-select relative w-fit has-[select:disabled]:opacity-45",
    select:
      "h-9 w-full min-w-0 appearance-none rounded-xl border border-transparent bg-white/55 dark:bg-neutral-900/55 py-1 pr-8 pl-3.5 text-sm text-foreground backdrop-blur-3xl backdrop-saturate-125 transition-all outline-none select-none hover:bg-white/70 dark:hover:bg-neutral-900/70 focus-visible:bg-white/80 dark:focus-visible:bg-neutral-900/80 focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:ring-2 aria-invalid:ring-destructive/40 data-[size=sm]:h-8",
    icon: "pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground select-none",
    option: "bg-[Canvas] text-[CanvasText]",
    optgroup: "bg-[Canvas] text-[CanvasText]",
  },
}

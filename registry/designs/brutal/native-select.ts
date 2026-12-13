import type { SlotRecipe } from "../../types"

export const brutalNativeSelectRecipe: SlotRecipe = {
  component: "native-select",
  style: "brutal",
  slots: {
    wrapper: "group/native-select relative w-fit has-[select:disabled]:opacity-50",
    select:
      "h-9 w-full min-w-0 appearance-none rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background py-1 pr-8 pl-3 text-sm font-bold text-foreground shadow-[3px_3px_0_var(--foreground)] transition-all outline-none select-none focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5 focus-visible:shadow-[5px_5px_0_var(--foreground)] focus-visible:bg-secondary/20 disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:shadow-[3px_3px_0_var(--destructive)] data-[size=sm]:h-8",
    icon: "pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-foreground stroke-[2.5] select-none",
    option: "bg-[Canvas] text-[CanvasText]",
    optgroup: "bg-[Canvas] text-[CanvasText]",
  },
}

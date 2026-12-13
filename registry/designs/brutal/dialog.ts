import type { SlotRecipe } from "../../types"

export const brutalDialogRecipe: SlotRecipe = {
  component: "dialog",
  style: "brutal",
  slots: {
    overlay:
      "fixed inset-0 isolate z-50 bg-black/40 transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
    content:
      "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-6 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-card p-6 text-sm text-foreground shadow-[8px_8px_0_var(--foreground)] transition-all duration-150 outline-none sm:max-w-md data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    header: "flex flex-col gap-2",
    footer: "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
    title: "text-base leading-none font-black uppercase tracking-wide",
    description: "text-sm font-medium text-muted-foreground",
  },
}

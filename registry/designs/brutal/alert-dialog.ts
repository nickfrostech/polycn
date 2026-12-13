import type { SlotRecipe } from "../../types"

export const brutalAlertDialogRecipe: SlotRecipe = {
  component: "alert-dialog",
  style: "brutal",
  slots: {
    overlay:
      "fixed inset-0 isolate z-50 bg-black/40 transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
    content:
      "group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-6 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-card p-6 text-foreground shadow-[8px_8px_0_var(--foreground)] transition-all duration-150 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-lg data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    header:
      "grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-6 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
    footer:
      "flex flex-col-reverse gap-2 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
    media:
      "mb-2 inline-flex size-16 items-center justify-center rounded-[var(--poly-brutal-radius,0px)] bg-secondary sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-8",
    title:
      "text-base font-black uppercase tracking-wide sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
    description: "text-sm font-medium text-balance text-muted-foreground md:text-pretty",
  },
}

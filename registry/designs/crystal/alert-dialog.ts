import type { SlotRecipe } from "../../types"

export const crystalAlertDialogRecipe: SlotRecipe = {
  component: "alert-dialog",
  style: "crystal",
  slots: {
    overlay:
      "fixed inset-0 isolate z-50 bg-slate-950/25 backdrop-blur-md transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
    content:
      "group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-6 rounded-2xl border border-white/65 dark:border-white/22 bg-gradient-to-br from-white/70 via-white/50 to-white/35 dark:from-neutral-900/70 dark:via-neutral-900/55 dark:to-neutral-950/60 p-6 text-foreground dark:text-white backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_24px_64px_rgba(0,0,0,0.2)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_28px_72px_rgba(0,0,0,0.6)] transition-all duration-150 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-lg data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    header:
      "grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-6 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
    footer:
      "flex flex-col-reverse gap-2 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
    media:
      "mb-2 inline-flex size-16 items-center justify-center rounded-2xl border border-white/70 dark:border-white/25 bg-white/40 dark:bg-white/10 sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-8",
    title:
      "text-lg font-bold tracking-tight sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
    description:
      "text-sm text-balance text-foreground/75 dark:text-white/75 md:text-pretty",
  },
}

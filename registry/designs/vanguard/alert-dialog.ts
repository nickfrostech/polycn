import type { SlotRecipe } from "../../types"

export const vanguardAlertDialogRecipe: SlotRecipe = {
  component: "alert-dialog",
  style: "vanguard",
  slots: {
    overlay:
      "fixed inset-0 isolate z-50 bg-neutral-950/60 backdrop-blur-xs transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
    content:
      "group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-6 rounded-none border-2 border-primary/70 bg-white dark:bg-neutral-950 p-6 font-mono text-foreground [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,16px_100%,0_calc(100%-16px))] shadow-[0_0_32px_color-mix(in_oklch,var(--primary),transparent_72%),inset_0_0_24px_color-mix(in_oklch,var(--primary),transparent_88%)] transition-all duration-150 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-lg data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    header:
      "grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-6 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
    footer:
      "flex flex-col-reverse gap-2 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
    media:
      "mb-2 inline-flex size-16 items-center justify-center rounded-none bg-primary/10 text-primary sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-8",
    title:
      "text-sm font-bold uppercase tracking-widest text-primary sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
    description:
      "text-xs text-balance text-neutral-600 dark:text-primary/75 md:text-pretty",
  },
}

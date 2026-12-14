import type { SlotRecipe } from "../../types"

export const vanguardDialogRecipe: SlotRecipe = {
  component: "dialog",
  style: "vanguard",
  slots: {
    overlay:
      "fixed inset-0 isolate z-50 bg-neutral-950/60 backdrop-blur-xs transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
    content:
      "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-6 rounded-none border-2 border-primary/70 bg-white dark:bg-neutral-950 p-6 font-mono text-sm text-foreground [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,16px_100%,0_calc(100%-16px))] shadow-[0_0_32px_color-mix(in_oklch,var(--primary),transparent_72%),inset_0_0_24px_color-mix(in_oklch,var(--primary),transparent_88%)] transition-all duration-150 outline-none sm:max-w-md data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    header: "flex flex-col gap-2",
    footer: "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
    title: "text-sm leading-none font-bold uppercase tracking-widest text-primary",
    description: "text-xs text-neutral-600 dark:text-primary/75",
  },
}

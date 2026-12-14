import type { SlotRecipe } from "../../types"

export const crystalDialogRecipe: SlotRecipe = {
  component: "dialog",
  style: "crystal",
  slots: {
    overlay:
      "fixed inset-0 isolate z-50 bg-slate-950/25 backdrop-blur-md transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
    content:
      "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-6 rounded-2xl border border-white/65 dark:border-white/22 bg-gradient-to-br from-white/70 via-white/50 to-white/35 dark:from-neutral-900/70 dark:via-neutral-900/55 dark:to-neutral-950/60 p-6 text-sm text-foreground dark:text-white backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_24px_64px_rgba(0,0,0,0.2)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_28px_72px_rgba(0,0,0,0.6)] transition-all duration-150 outline-none sm:max-w-md data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    header: "flex flex-col gap-2",
    footer: "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
    title: "text-base leading-none font-bold tracking-tight",
    description: "text-sm text-foreground/75 dark:text-white/75",
  },
}

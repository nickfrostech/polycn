import type { SlotRecipe } from "../../types"

export const frostedDialogRecipe: SlotRecipe = {
  component: "dialog",
  style: "frosted",
  slots: {
    overlay:
      "fixed inset-0 isolate z-50 bg-black/20 backdrop-blur-sm transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
    content:
      "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-6 rounded-2xl bg-white/75 dark:bg-neutral-900/75 p-6 text-sm text-foreground backdrop-blur-3xl backdrop-saturate-150 shadow-[0_20px_60px_rgba(0,0,0,0.12)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.55)] transition-all duration-150 outline-none sm:max-w-md data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
    header: "flex flex-col gap-2",
    footer: "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
    title: "text-base leading-none font-semibold tracking-tight text-foreground",
    description: "text-sm text-foreground/70",
  },
}

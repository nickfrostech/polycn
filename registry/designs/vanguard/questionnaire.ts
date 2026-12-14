import type { SlotRecipe } from "../../types"

export const vanguardQuestionnaireRecipe: SlotRecipe = {
  component: "questionnaire",
  style: "vanguard",
  slots: {
    root: "flex w-full flex-col gap-3 rounded-none border border-primary/50 bg-white/95 dark:bg-neutral-950/85 p-3.5 text-foreground [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",
    header: "flex flex-col gap-0.5",
    title: "font-mono text-xs font-semibold uppercase tracking-widest text-primary",
    description: "font-mono text-[11px] text-muted-foreground",
    options: "flex flex-col gap-1.5",
    option:
      "flex w-full items-center gap-2 rounded-none border border-primary/35 bg-primary/5 px-3 py-2 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:border-primary/80 hover:bg-primary/15 data-[selected=true]:border-primary data-[selected=true]:bg-primary/20 data-[selected=true]:text-primary",
    footer: "flex items-center justify-end gap-2 pt-1",
  },
}

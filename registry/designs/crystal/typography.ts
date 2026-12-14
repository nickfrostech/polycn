import type { SlotRecipe } from "../../types"

export const crystalTypographyRecipe: SlotRecipe = {
  component: "typography",
  style: "crystal",
  slots: {
    h1: "scroll-m-20 text-4xl font-bold tracking-tight text-foreground text-balance",
    h2: "scroll-m-20 border-b border-white/45 dark:border-white/15 pb-2 text-3xl font-semibold tracking-tight text-foreground first:mt-0",
    h3: "scroll-m-20 text-2xl font-semibold tracking-tight text-foreground",
    h4: "scroll-m-20 text-xl font-semibold tracking-tight text-foreground",
    p: "leading-7 text-foreground/90 [&:not(:first-child)]:mt-6",
    blockquote:
      "mt-6 rounded-r-xl border border-white/55 dark:border-white/20 border-l-2 border-l-primary bg-gradient-to-br from-white/35 to-white/15 dark:from-white/10 dark:to-white/4 py-2 pl-5 pr-4 italic text-foreground/85 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]",
    list: "my-6 ml-6 list-disc text-foreground/90 [&>li]:mt-2",
    inlineCode:
      "relative rounded-lg border border-white/60 dark:border-white/20 bg-white/40 dark:bg-white/10 px-1.5 py-0.5 font-mono text-sm font-medium text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]",
    lead: "text-xl text-foreground/70 dark:text-white/70",
    large: "text-lg font-semibold text-foreground",
    small: "text-sm leading-none font-medium text-foreground/85",
    muted: "text-sm text-foreground/65 dark:text-white/60",
  },
}

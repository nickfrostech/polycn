import type { SlotRecipe } from "../../types"

export const frostedTypographyRecipe: SlotRecipe = {
  component: "typography",
  style: "frosted",
  slots: {
    h1: "scroll-m-20 text-4xl font-bold tracking-tight text-foreground text-balance",
    h2: "scroll-m-20 border-b border-foreground/10 pb-2 text-3xl font-semibold tracking-tight text-foreground first:mt-0",
    h3: "scroll-m-20 text-2xl font-semibold tracking-tight text-foreground",
    h4: "scroll-m-20 text-xl font-semibold tracking-tight text-foreground",
    p: "leading-7 text-foreground/90 [&:not(:first-child)]:mt-6",
    blockquote:
      "mt-6 rounded-r-xl border-l-2 border-primary/50 bg-white/40 dark:bg-neutral-900/40 py-2 pl-5 pr-4 italic text-foreground/85 backdrop-blur-2xl",
    list: "my-6 ml-6 list-disc text-foreground/90 [&>li]:mt-2",
    inlineCode:
      "relative rounded-lg bg-white/55 dark:bg-neutral-900/55 px-1.5 py-0.5 font-mono text-sm font-medium text-foreground backdrop-blur-2xl",
    lead: "text-xl text-muted-foreground",
    large: "text-lg font-semibold text-foreground",
    small: "text-sm leading-none font-medium text-foreground/85",
    muted: "text-sm text-muted-foreground",
  },
}

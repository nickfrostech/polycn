import type { SlotRecipe } from "../../types"

export const vanguardTypographyRecipe: SlotRecipe = {
  component: "typography",
  style: "vanguard",
  slots: {
    h1: "scroll-m-20 font-mono text-3xl font-bold uppercase tracking-widest text-foreground text-balance",
    h2: "scroll-m-20 border-b border-primary/40 pb-2 font-mono text-2xl font-bold uppercase tracking-wider text-foreground first:mt-0",
    h3: "scroll-m-20 font-mono text-xl font-semibold uppercase tracking-wider text-foreground",
    h4: "scroll-m-20 font-mono text-base font-semibold uppercase tracking-wider text-primary",
    p: "font-mono text-xs leading-6 text-foreground/90 [&:not(:first-child)]:mt-4",
    blockquote:
      "mt-4 border-l-2 border-primary bg-primary/5 dark:bg-primary/10 py-2 pl-4 pr-3 font-mono text-xs italic text-foreground/85",
    list: "my-4 ml-5 list-disc font-mono text-xs text-foreground/90 [&>li]:mt-1.5",
    inlineCode:
      "relative rounded-none border border-primary/40 bg-primary/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-primary",
    lead: "font-mono text-sm tracking-wide text-muted-foreground",
    large: "font-mono text-sm font-semibold uppercase tracking-wider text-foreground",
    small: "font-mono text-[11px] leading-none font-semibold uppercase tracking-widest text-primary",
    muted: "font-mono text-xs text-muted-foreground",
  },
}

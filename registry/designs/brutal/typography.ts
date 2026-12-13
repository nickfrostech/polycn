import type { SlotRecipe } from "../../types"

export const brutalTypographyRecipe: SlotRecipe = {
  component: "typography",
  style: "brutal",
  slots: {
    h1: "scroll-m-20 text-4xl font-black uppercase tracking-tight text-foreground text-balance",
    h2: "scroll-m-20 border-b-2 border-foreground pb-2 text-3xl font-black uppercase tracking-tight text-foreground first:mt-0",
    h3: "scroll-m-20 text-2xl font-black uppercase tracking-tight text-foreground",
    h4: "scroll-m-20 text-xl font-black uppercase tracking-tight text-foreground",
    p: "leading-7 font-medium text-foreground [&:not(:first-child)]:mt-6",
    blockquote:
      "mt-6 border-l-4 border-foreground bg-secondary/40 py-2 pl-5 pr-4 font-bold italic text-foreground",
    list: "my-6 ml-6 list-disc font-medium text-foreground [&>li]:mt-2",
    inlineCode:
      "relative rounded-none border border-foreground bg-secondary px-1.5 py-0.5 font-mono text-sm font-black text-foreground",
    lead: "text-xl font-bold text-muted-foreground",
    large: "text-lg font-black uppercase tracking-tight text-foreground",
    small: "text-xs leading-none font-black uppercase tracking-wider text-foreground",
    muted: "text-sm font-medium text-muted-foreground",
  },
}

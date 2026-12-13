import type { SlotRecipe } from "../../types"

export const defaultEmptyRecipe: SlotRecipe = {
  component: "empty",
  style: "default",
  slots: {
    root: "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border p-12 text-center text-balance",
    header: "flex max-w-sm flex-col items-center gap-2",
    media:
      "mb-2 flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-6",
    title: "cn-font-heading text-lg font-medium tracking-tight",
    description:
      "text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
    content:
      "flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance",
  },
}

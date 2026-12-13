import type { SlotRecipe } from "../../types"

export const brutalItemRecipe: SlotRecipe = {
  component: "item",
  style: "brutal",
  slots: {
    group:
      "group/item-group flex w-full flex-col gap-3 has-data-[size=sm]:gap-2 has-data-[size=xs]:gap-1.5",
    separator: "my-1.5 h-0.5 bg-foreground",
    itemBase:
      "group/item flex w-full flex-wrap items-center rounded-[var(--poly-brutal-radius,0px)] border-2 text-sm transition-colors duration-100 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground [a]:transition-colors [a]:hover:bg-secondary/35",
    variantDefault: "border-transparent",
    variantOutline:
      "border-foreground bg-background shadow-[3px_3px_0_var(--foreground)]",
    variantMuted: "border-foreground bg-secondary/40",
    mediaBase:
      "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
    mediaIcon:
      "size-8 rounded-none border-2 border-foreground bg-secondary text-foreground [&_svg:not([class*='size-'])]:size-4",
    mediaImage:
      "size-10 overflow-hidden rounded-none border-2 border-foreground group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover",
    content:
      "flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none",
    title:
      "line-clamp-1 flex w-fit items-center gap-2 text-sm leading-snug font-black uppercase tracking-tight text-foreground underline-offset-4",
    description:
      "line-clamp-2 text-left text-sm leading-normal font-medium text-muted-foreground group-data-[size=xs]/item:text-xs [&>a]:font-bold [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-foreground",
    actions: "flex items-center gap-2",
    header: "flex basis-full items-center justify-between gap-2",
    footer: "flex basis-full items-center justify-between gap-2",
  },
}

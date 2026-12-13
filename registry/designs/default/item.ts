import type { SlotRecipe } from "../../types"

export const defaultItemRecipe: SlotRecipe = {
  component: "item",
  style: "default",
  slots: {
    group:
      "group/item-group flex w-full flex-col gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2",
    separator: "my-2",
    itemBase:
      "group/item flex w-full flex-wrap items-center rounded-md border text-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-muted",
    variantDefault: "border-transparent",
    variantOutline: "border-border",
    variantMuted: "border-transparent bg-muted/50",
    mediaBase:
      "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
    mediaIcon: "[&_svg:not([class*='size-'])]:size-4",
    mediaImage:
      "size-10 overflow-hidden rounded-sm group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover",
    content:
      "flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none",
    title:
      "line-clamp-1 flex w-fit items-center gap-2 text-sm leading-snug font-medium underline-offset-4",
    description:
      "line-clamp-2 text-left text-sm leading-normal font-normal text-muted-foreground group-data-[size=xs]/item:text-xs [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
    actions: "flex items-center gap-2",
    header: "flex basis-full items-center justify-between gap-2",
    footer: "flex basis-full items-center justify-between gap-2",
  },
}

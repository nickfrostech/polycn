import type { SlotRecipe } from "../../types"

export const frostedItemRecipe: SlotRecipe = {
  component: "item",
  style: "frosted",
  slots: {
    group:
      "group/item-group flex w-full flex-col gap-3 has-data-[size=sm]:gap-2 has-data-[size=xs]:gap-1.5",
    separator: "my-1.5 bg-foreground/10",
    itemBase:
      "group/item flex w-full flex-wrap items-center rounded-xl border border-transparent text-sm transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-primary/40 [a]:transition-all [a]:hover:bg-white/70 dark:[a]:hover:bg-neutral-900/70",
    variantDefault: "bg-transparent",
    variantOutline:
      "bg-white/55 dark:bg-neutral-900/55 backdrop-blur-3xl backdrop-saturate-125",
    variantMuted:
      "bg-white/35 dark:bg-neutral-900/35 backdrop-blur-2xl",
    mediaBase:
      "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
    mediaIcon:
      "size-8 rounded-lg bg-white/50 dark:bg-white/8 text-foreground/80 [&_svg:not([class*='size-'])]:size-4",
    mediaImage:
      "size-10 overflow-hidden rounded-lg group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover",
    content:
      "flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none",
    title:
      "line-clamp-1 flex w-fit items-center gap-2 text-sm leading-snug font-medium text-foreground underline-offset-4",
    description:
      "line-clamp-2 text-left text-sm leading-normal font-normal text-muted-foreground group-data-[size=xs]/item:text-xs [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
    actions: "flex items-center gap-2",
    header: "flex basis-full items-center justify-between gap-2",
    footer: "flex basis-full items-center justify-between gap-2",
  },
}

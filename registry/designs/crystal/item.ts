import type { SlotRecipe } from "../../types"

export const crystalItemRecipe: SlotRecipe = {
  component: "item",
  style: "crystal",
  slots: {
    group:
      "group/item-group flex w-full flex-col gap-3 has-data-[size=sm]:gap-2 has-data-[size=xs]:gap-1.5",
    separator: "my-1.5 bg-white/40 dark:bg-white/15",
    itemBase:
      "group/item flex w-full flex-wrap items-center rounded-xl border text-sm transition-all duration-150 outline-none focus-visible:border-primary/70 focus-visible:ring-3 focus-visible:ring-primary/25 [a]:transition-all [a]:hover:border-white/80 dark:[a]:hover:border-white/35 [a]:hover:from-white/55 [a]:hover:to-white/25",
    variantDefault: "border-transparent",
    variantOutline:
      "border-white/60 dark:border-white/20 bg-gradient-to-br from-white/40 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_4px_14px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_16px_rgba(0,0,0,0.3)]",
    variantMuted:
      "border-white/40 dark:border-white/12 bg-gradient-to-br from-white/25 via-white/15 to-white/10 dark:from-white/8 dark:via-white/4 dark:to-white/2 backdrop-blur-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]",
    mediaBase:
      "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
    mediaIcon:
      "size-8 rounded-lg border border-white/60 dark:border-white/20 bg-white/40 dark:bg-white/10 text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] [&_svg:not([class*='size-'])]:size-4",
    mediaImage:
      "size-10 overflow-hidden rounded-lg border border-white/50 dark:border-white/20 group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover",
    content:
      "flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none",
    title:
      "line-clamp-1 flex w-fit items-center gap-2 text-sm leading-snug font-medium text-foreground underline-offset-4",
    description:
      "line-clamp-2 text-left text-sm leading-normal font-normal text-foreground/65 dark:text-white/60 group-data-[size=xs]/item:text-xs [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
    actions: "flex items-center gap-2",
    header: "flex basis-full items-center justify-between gap-2",
    footer: "flex basis-full items-center justify-between gap-2",
  },
}

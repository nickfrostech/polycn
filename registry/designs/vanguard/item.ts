import type { SlotRecipe } from "../../types"

export const vanguardItemRecipe: SlotRecipe = {
  component: "item",
  style: "vanguard",
  slots: {
    group:
      "group/item-group flex w-full flex-col gap-3 has-data-[size=sm]:gap-2 has-data-[size=xs]:gap-1.5",
    separator: "my-1.5 bg-primary/30",
    itemBase:
      "group/item flex w-full flex-wrap items-center rounded-none border text-sm transition-all duration-150 outline-none focus-visible:border-primary [a]:transition-all [a]:hover:border-primary/80 [a]:hover:bg-primary/10",
    variantDefault: "border-transparent",
    variantOutline:
      "border-primary/45 bg-white/90 dark:bg-neutral-950/80 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",
    variantMuted:
      "border-primary/25 bg-primary/5 dark:bg-primary/10",
    mediaBase:
      "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
    mediaIcon:
      "size-8 rounded-none border border-primary/40 bg-primary/10 text-primary [&_svg:not([class*='size-'])]:size-4",
    mediaImage:
      "size-10 overflow-hidden rounded-none border border-primary/45 [clip-path:polygon(0_0,calc(100%-5px)_0,100%_5px,100%_100%,5px_100%,0_calc(100%-5px))] group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover",
    content:
      "flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none",
    title:
      "line-clamp-1 flex w-fit items-center gap-2 font-mono text-xs leading-snug font-semibold uppercase tracking-wider text-foreground underline-offset-4",
    description:
      "line-clamp-2 text-left font-mono text-xs leading-normal text-muted-foreground group-data-[size=xs]/item:text-[11px] [&>a]:text-primary [&>a]:underline [&>a]:underline-offset-4",
    actions: "flex items-center gap-2",
    header: "flex basis-full items-center justify-between gap-2",
    footer: "flex basis-full items-center justify-between gap-2",
  },
}

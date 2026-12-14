import type { SlotRecipe } from "../../types"

export const vanguardMenubarRecipe: SlotRecipe = {
  component: "menubar",
  style: "vanguard",
  slots: {
    root: "flex h-9 items-center gap-1 rounded-none border border-primary/45 bg-white/90 dark:bg-neutral-950/85 p-1 [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]",
    trigger:
      "flex items-center rounded-none px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-foreground outline-hidden select-none transition-colors hover:bg-primary/15 hover:text-primary aria-expanded:bg-primary/20 aria-expanded:text-primary",
    content:
      "min-w-36 rounded-none border border-primary/50 bg-white/95 dark:bg-neutral-950/95 p-1 text-foreground [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))] shadow-[0_0_20px_color-mix(in_oklch,var(--primary),transparent_80%)] duration-100 data-[open]:animate-in data-[open]:fade-in-0",
    item: "group/menubar-item gap-2 rounded-none px-2 py-1.5 font-mono text-xs uppercase tracking-wider focus:bg-primary/20 focus:text-primary data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/15 data-[disabled]:opacity-35 [&_svg:not([class*='size-'])]:size-3.5",
    checkboxItem:
      "relative flex cursor-default items-center gap-2 rounded-none py-1.5 pr-2 pl-8 font-mono text-xs uppercase tracking-wider outline-hidden select-none focus:bg-primary/20 focus:text-primary data-[inset]:pl-8 data-[disabled]:pointer-events-none data-[disabled]:opacity-35 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    radioItem:
      "relative flex cursor-default items-center gap-2 rounded-none py-1.5 pr-2 pl-8 font-mono text-xs uppercase tracking-wider outline-hidden select-none focus:bg-primary/20 focus:text-primary data-[inset]:pl-8 data-[disabled]:pointer-events-none data-[disabled]:opacity-35 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
    label:
      "px-2 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary/70 data-[inset]:pl-8",
    separator: "-mx-1 my-1 h-px bg-primary/30",
    shortcut:
      "ml-auto font-mono text-[10px] tracking-widest text-primary/65",
    subTrigger:
      "gap-2 rounded-none px-2 py-1.5 font-mono text-xs uppercase tracking-wider focus:bg-primary/20 focus:text-primary data-[inset]:pl-8 data-[open]:bg-primary/20 data-[open]:text-primary [&_svg:not([class*='size-'])]:size-3.5",
    subContent:
      "min-w-32 rounded-none border border-primary/50 bg-white/95 dark:bg-neutral-950/95 p-1 text-foreground [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))] duration-100 data-[open]:animate-in data-[open]:fade-in-0",
  },
}

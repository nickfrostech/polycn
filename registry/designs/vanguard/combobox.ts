import type { SlotRecipe } from "../../types"

export const vanguardComboboxRecipe: SlotRecipe = {
  component: "combobox",
  style: "vanguard",
  slots: {
    content:
      "group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-none border border-primary/50 bg-white/95 dark:bg-neutral-950/95 text-foreground [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))] shadow-[0_0_24px_color-mix(in_oklch,var(--primary),transparent_80%)] duration-100 data-[chips=true]:min-w-(--anchor-width) data-[open]:animate-in data-[open]:fade-in-0",
    list: "max-h-72 scroll-py-1 overflow-y-auto overscroll-contain p-1 data-[empty]:p-0",
    item: "relative flex w-full cursor-default items-center gap-2 rounded-none py-1.5 pr-8 pl-2 font-mono text-xs uppercase tracking-wider outline-hidden select-none data-[highlighted]:bg-primary/20 data-[highlighted]:text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-35 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
    label:
      "px-2 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary/70",
    empty:
      "hidden w-full justify-center py-2 text-center font-mono text-xs uppercase text-muted-foreground group-data-[empty]/combobox-content:flex",
    separator: "-mx-1 my-1 h-px bg-primary/30",
    chips:
      "flex min-h-9 flex-wrap items-center gap-1.5 rounded-none border border-primary/50 bg-white/90 dark:bg-neutral-950/80 px-2.5 py-1.5 font-mono text-xs [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))] transition-all focus-within:border-primary has-data-[slot=combobox-chip]:px-1.5",
    chip: "flex h-6 w-fit items-center justify-center gap-1 rounded-none border border-primary/45 bg-primary/10 px-1.5 font-mono text-[11px] font-semibold uppercase whitespace-nowrap text-primary has-disabled:opacity-35 has-data-[slot=combobox-chip-remove]:pr-0",
  },
}

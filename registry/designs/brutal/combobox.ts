import type { SlotRecipe } from "../../types"

export const brutalComboboxRecipe: SlotRecipe = {
  component: "combobox",
  style: "brutal",
  slots: {
    content:
      "group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0_var(--foreground)] duration-100 data-[chips=true]:min-w-(--anchor-width) data-[open]:animate-in data-[open]:fade-in-0",
    list: "max-h-72 scroll-py-1 overflow-y-auto overscroll-contain p-1 data-[empty]:p-0",
    item: "relative flex w-full cursor-default items-center gap-2 rounded-none py-1.5 pr-8 pl-2 text-xs font-bold uppercase tracking-wide outline-hidden select-none data-[highlighted]:bg-primary data-[highlighted]:text-primary-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    label:
      "px-2 py-1.5 text-[11px] font-black uppercase tracking-widest text-muted-foreground",
    empty:
      "hidden w-full justify-center py-2 text-center text-xs font-bold uppercase text-muted-foreground group-data-[empty]/combobox-content:flex",
    separator: "-mx-1 my-1 h-0.5 bg-foreground",
    chips:
      "flex min-h-9 flex-wrap items-center gap-1.5 rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background px-2.5 py-1.5 text-sm shadow-[3px_3px_0_var(--foreground)] transition-all focus-within:-translate-x-0.5 focus-within:-translate-y-0.5 focus-within:shadow-[5px_5px_0_var(--foreground)] has-data-[slot=combobox-chip]:px-1.5",
    chip: "flex h-6 w-fit items-center justify-center gap-1 rounded-none border border-foreground bg-secondary px-1.5 text-xs font-black uppercase whitespace-nowrap text-foreground has-disabled:opacity-50 has-data-[slot=combobox-chip-remove]:pr-0",
  },
}

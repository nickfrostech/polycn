import type { SlotRecipe } from "../../types"

export const frostedComboboxRecipe: SlotRecipe = {
  component: "combobox",
  style: "frosted",
  slots: {
    content:
      "group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-xl border border-transparent bg-white/75 dark:bg-neutral-900/75 text-foreground backdrop-blur-3xl backdrop-saturate-125 shadow-xl duration-100 data-[chips=true]:min-w-(--anchor-width) data-[open]:animate-in data-[open]:fade-in-0 data-[open]:zoom-in-95 data-[closed]:animate-out data-[closed]:fade-out-0 data-[closed]:zoom-out-95",
    list: "max-h-72 scroll-py-1 overflow-y-auto overscroll-contain p-1.5 data-[empty]:p-0",
    item: "relative flex w-full cursor-default items-center gap-2 rounded-lg py-1.5 pr-8 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-white/75 dark:data-[highlighted]:bg-white/12 data-[disabled]:pointer-events-none data-[disabled]:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    label: "px-2.5 py-1.5 text-xs font-medium text-muted-foreground",
    empty:
      "hidden w-full justify-center py-2 text-center text-sm text-muted-foreground group-data-[empty]/combobox-content:flex",
    separator: "-mx-1 my-1 h-px bg-foreground/10",
    chips:
      "flex min-h-9 flex-wrap items-center gap-1.5 rounded-xl border border-transparent bg-white/55 dark:bg-neutral-900/55 px-2.5 py-1.5 text-sm backdrop-blur-3xl transition-all focus-within:bg-white/80 dark:focus-within:bg-neutral-900/80 focus-within:ring-2 focus-within:ring-primary/40 has-data-[slot=combobox-chip]:px-1.5",
    chip: "flex h-6 w-fit items-center justify-center gap-1 rounded-lg bg-white/70 dark:bg-white/12 px-2 text-xs font-medium whitespace-nowrap text-foreground has-disabled:opacity-45 has-data-[slot=combobox-chip-remove]:pr-0",
  },
}

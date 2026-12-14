import type { SlotRecipe } from "../../types"

export const crystalComboboxRecipe: SlotRecipe = {
  component: "combobox",
  style: "crystal",
  slots: {
    content:
      "group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-xl border border-white/65 dark:border-white/20 bg-gradient-to-br from-white/75 via-white/60 to-white/45 dark:from-neutral-900/80 dark:via-neutral-900/70 dark:to-neutral-900/60 text-foreground backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_12px_32px_rgba(0,0,0,0.14)] duration-100 data-[chips=true]:min-w-(--anchor-width) data-[open]:animate-in data-[open]:fade-in-0 data-[open]:zoom-in-95 data-[closed]:animate-out data-[closed]:fade-out-0 data-[closed]:zoom-out-95",
    list: "max-h-72 scroll-py-1 overflow-y-auto overscroll-contain p-1.5 data-[empty]:p-0",
    item: "relative flex w-full cursor-default items-center gap-2 rounded-lg py-1.5 pr-8 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-white/55 dark:data-[highlighted]:bg-white/14 data-[disabled]:pointer-events-none data-[disabled]:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    label: "px-2.5 py-1.5 text-xs font-semibold text-foreground/70",
    empty:
      "hidden w-full justify-center py-2 text-center text-sm text-foreground/65 group-data-[empty]/combobox-content:flex",
    separator: "-mx-1 my-1 h-px bg-white/45 dark:bg-white/15",
    chips:
      "flex min-h-9 flex-wrap items-center gap-1.5 rounded-xl border border-white/60 dark:border-white/20 bg-gradient-to-br from-white/40 via-white/25 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/4 px-2.5 py-1.5 text-sm backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_4px_14px_rgba(0,0,0,0.06)] transition-all focus-within:border-primary/70 focus-within:ring-3 focus-within:ring-primary/25 has-data-[slot=combobox-chip]:px-1.5",
    chip: "flex h-6 w-fit items-center justify-center gap-1 rounded-lg border border-white/60 dark:border-white/20 bg-white/50 dark:bg-white/12 px-2 text-xs font-medium whitespace-nowrap text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] has-disabled:opacity-40 has-data-[slot=combobox-chip-remove]:pr-0",
  },
}

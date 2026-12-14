import type { SlotRecipe } from "../../types"

export const vanguardInputGroupRecipe: SlotRecipe = {
  component: "input-group",
  style: "vanguard",
  slots: {
    root: "group/input-group relative flex h-9 w-full min-w-0 items-center rounded-none border border-primary/50 bg-white/90 dark:bg-neutral-950/80 [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))] transition-all outline-none hover:border-primary/80 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto has-[[data-slot=input-group-control]:focus-visible]:border-primary has-[[data-slot=input-group-control]:focus-visible]:bg-primary/5 dark:has-[[data-slot=input-group-control]:focus-visible]:bg-primary/10 has-[[data-slot=input-group-control]:focus-visible]:shadow-[0_0_16px_color-mix(in_oklch,var(--primary),transparent_65%),inset_0_0_10px_color-mix(in_oklch,var(--primary),transparent_82%)] has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:shadow-[0_0_12px_color-mix(in_oklch,var(--destructive),transparent_65%)] has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
    addon:
      "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 font-mono text-xs uppercase tracking-wider text-primary/70 select-none group-data-[disabled=true]/input-group:opacity-35 [&>kbd]:rounded-none [&>svg:not([class*='size-'])]:size-3.5",
    button:
      "flex items-center gap-1.5 rounded-none [clip-path:none] font-mono text-[11px] uppercase tracking-wider shadow-none",
    text: "flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary/70 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3.5",
    input:
      "flex-1 rounded-none border-0 bg-transparent [clip-path:none] shadow-none ring-0 hover:border-0 focus-visible:border-0 focus-visible:bg-transparent focus-visible:shadow-none focus-visible:ring-0 aria-invalid:shadow-none aria-invalid:ring-0 dark:bg-transparent dark:focus-visible:bg-transparent",
    textarea:
      "flex-1 resize-none rounded-none border-0 bg-transparent py-2 [clip-path:none] shadow-none ring-0 hover:border-0 focus-visible:border-0 focus-visible:bg-transparent focus-visible:shadow-none focus-visible:ring-0 aria-invalid:shadow-none aria-invalid:ring-0 dark:bg-transparent dark:focus-visible:bg-transparent",
  },
}

import type { SlotRecipe } from "../../types"

export const vanguardNativeSelectRecipe: SlotRecipe = {
  component: "native-select",
  style: "vanguard",
  slots: {
    wrapper: "group/native-select relative w-fit has-[select:disabled]:opacity-35",
    select:
      "h-9 w-full min-w-0 appearance-none rounded-none border border-primary/50 bg-white/90 dark:bg-neutral-950/80 py-1 pr-8 pl-3 font-mono text-xs tracking-wide text-foreground [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))] transition-all outline-none select-none hover:border-primary/80 focus-visible:border-primary focus-visible:bg-primary/5 dark:focus-visible:bg-primary/10 focus-visible:shadow-[0_0_16px_color-mix(in_oklch,var(--primary),transparent_65%),inset_0_0_10px_color-mix(in_oklch,var(--primary),transparent_82%)] disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:shadow-[0_0_12px_color-mix(in_oklch,var(--destructive),transparent_65%)] data-[size=sm]:h-8",
    icon: "pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-primary select-none",
    option: "bg-[Canvas] text-[CanvasText]",
    optgroup: "bg-[Canvas] text-[CanvasText]",
  },
}

import type { SlotRecipe } from "../../types"

export const vanguardFieldRecipe: SlotRecipe = {
  component: "field",
  style: "vanguard",
  slots: {
    set: "flex flex-col gap-6 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
    legend:
      "mb-3 font-mono font-semibold uppercase tracking-widest text-foreground data-[variant=label]:text-xs data-[variant=legend]:text-sm",
    group:
      "group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
    field: "group/field flex w-full gap-3 data-[invalid=true]:text-destructive",
    content: "group/field-content flex flex-1 flex-col gap-1 leading-snug",
    label:
      "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-35 has-[[data-checked]]:border-primary has-[[data-checked]]:bg-primary/10 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-none has-[>[data-slot=field]]:border has-[>[data-slot=field]]:border-primary/40 has-[>[data-slot=field]]:[clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))] has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:border-primary/80 has-[>[data-slot=field]]:has-[:focus-visible]:border-primary *:data-[slot=field]:p-3",
    title:
      "flex w-fit items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground group-data-[disabled=true]/field:opacity-35",
    description:
      "text-left font-mono text-xs leading-relaxed text-muted-foreground group-has-[[data-orientation=horizontal]]/field:text-balance [[data-variant=legend]+&]:-mt-1.5 last:mt-0 nth-last-2:-mt-1 [&>a]:text-primary [&>a]:underline [&>a]:underline-offset-4",
    separator:
      "relative -my-2 h-5 font-mono text-[11px] uppercase tracking-widest group-data-[variant=outline]/field-group:-mb-2",
    separatorContent:
      "relative mx-auto block w-fit bg-background px-2 font-mono text-[11px] uppercase tracking-widest text-primary/80",
    error: "font-mono text-xs uppercase tracking-wider text-destructive",
  },
}

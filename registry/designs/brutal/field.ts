import type { SlotRecipe } from "../../types"

export const brutalFieldRecipe: SlotRecipe = {
  component: "field",
  style: "brutal",
  slots: {
    set: "flex flex-col gap-6 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
    legend:
      "mb-3 font-black uppercase tracking-tight text-foreground data-[variant=label]:text-xs data-[variant=legend]:text-base",
    group:
      "group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
    field: "group/field flex w-full gap-3 data-[invalid=true]:text-destructive",
    content: "group/field-content flex flex-1 flex-col gap-1 leading-snug",
    label:
      "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-[[data-checked]]:bg-secondary/35 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-[var(--poly-brutal-radius,0px)] has-[>[data-slot=field]]:border-2 has-[>[data-slot=field]]:border-foreground has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-secondary/20 has-[>[data-slot=field]]:has-[:focus-visible]:outline-2 has-[>[data-slot=field]]:has-[:focus-visible]:outline-offset-2 has-[>[data-slot=field]]:has-[:focus-visible]:outline-foreground *:data-[slot=field]:p-3",
    title:
      "flex w-fit items-center gap-2 text-sm font-black uppercase tracking-tight text-foreground group-data-[disabled=true]/field:opacity-50",
    description:
      "text-left text-sm leading-normal font-medium text-muted-foreground group-has-[[data-orientation=horizontal]]/field:text-balance [[data-variant=legend]+&]:-mt-1.5 last:mt-0 nth-last-2:-mt-1 [&>a]:font-bold [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-foreground",
    separator:
      "relative -my-2 h-5 text-xs font-bold uppercase tracking-wider group-data-[variant=outline]/field-group:-mb-2",
    separatorContent:
      "relative mx-auto block w-fit bg-background px-2 font-black uppercase text-foreground",
    error: "text-xs font-black uppercase tracking-wide text-destructive",
  },
}

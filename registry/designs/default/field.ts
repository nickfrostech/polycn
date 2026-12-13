import type { SlotRecipe } from "../../types"

export const defaultFieldRecipe: SlotRecipe = {
  component: "field",
  style: "default",
  slots: {
    set: "flex flex-col gap-6 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
    legend:
      "mb-3 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base",
    group:
      "group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
    field: "group/field flex w-full gap-3 data-[invalid=true]:text-destructive",
    content: "group/field-content flex flex-1 flex-col gap-1 leading-snug",
    label:
      "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-[[data-checked]]:border-primary/30 has-[[data-checked]]:bg-primary/5 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-3 dark:has-[[data-checked]]:border-primary/20 dark:has-[[data-checked]]:bg-primary/10",
    title:
      "flex w-fit items-center gap-2 text-sm font-medium group-data-[disabled=true]/field:opacity-50",
    description:
      "text-left text-sm leading-normal font-normal text-muted-foreground group-has-[[data-orientation=horizontal]]/field:text-balance [[data-variant=legend]+&]:-mt-1.5 last:mt-0 nth-last-2:-mt-1 [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
    separator:
      "relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2",
    separatorContent:
      "relative mx-auto block w-fit bg-background px-2 text-muted-foreground",
    error: "text-sm font-normal text-destructive",
  },
}

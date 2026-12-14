import type { SlotRecipe } from "../../types"

export const crystalFieldRecipe: SlotRecipe = {
  component: "field",
  style: "crystal",
  slots: {
    set: "flex flex-col gap-6 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
    legend:
      "mb-3 font-medium text-foreground data-[variant=label]:text-sm data-[variant=legend]:text-base",
    group:
      "group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
    field: "group/field flex w-full gap-3 data-[invalid=true]:text-destructive",
    content: "group/field-content flex flex-1 flex-col gap-1 leading-snug",
    label:
      "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-40 has-[[data-checked]]:border-primary/60 has-[[data-checked]]:bg-primary/10 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-xl has-[>[data-slot=field]]:border has-[>[data-slot=field]]:border-white/60 dark:has-[>[data-slot=field]]:border-white/20 has-[>[data-slot=field]]:bg-gradient-to-br has-[>[data-slot=field]]:from-white/40 has-[>[data-slot=field]]:via-white/25 has-[>[data-slot=field]]:to-white/15 dark:has-[>[data-slot=field]]:from-white/12 dark:has-[>[data-slot=field]]:via-white/6 dark:has-[>[data-slot=field]]:to-white/4 has-[>[data-slot=field]]:backdrop-blur-xl has-[>[data-slot=field]]:shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_4px_14px_rgba(0,0,0,0.06)] has-[>[data-slot=field]]:has-[:focus-visible]:border-primary/70 has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 has-[>[data-slot=field]]:has-[:focus-visible]:ring-primary/25 *:data-[slot=field]:p-3",
    title:
      "flex w-fit items-center gap-2 text-sm font-medium text-foreground group-data-[disabled=true]/field:opacity-40",
    description:
      "text-left text-sm leading-normal font-normal text-foreground/65 dark:text-white/60 group-has-[[data-orientation=horizontal]]/field:text-balance [[data-variant=legend]+&]:-mt-1.5 last:mt-0 nth-last-2:-mt-1 [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
    separator:
      "relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2",
    separatorContent:
      "relative mx-auto block w-fit rounded-full border border-white/50 dark:border-white/20 bg-white/60 dark:bg-neutral-900/60 px-2.5 text-xs text-foreground/70 backdrop-blur-xl",
    error: "text-sm font-normal text-destructive",
  },
}

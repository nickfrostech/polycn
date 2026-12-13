import type { SlotRecipe } from "../../types"

export const brutalToggleGroupRecipe: SlotRecipe = {
  component: "toggle-group",
  style: "brutal",
  slots: {
    root: "group/toggle-group flex w-fit flex-row items-center gap-[calc(var(--gap)*0.25rem)] rounded-[var(--poly-brutal-radius,0px)] data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
    item: "shrink-0 focus:z-10 focus-visible:z-10 group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t",
  },
}

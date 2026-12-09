import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderSeparatorTemplate(recipe: SlotRecipe): string {
  return `import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"

import { cn } from "@/lib/utils"

function Separator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        ${quoteString(recipe.slots.root)},
        className
      )}
      {...props}
    />
  )
}

export { Separator }
`
}

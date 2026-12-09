import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderLabelTemplate(recipe: SlotRecipe): string {
  return `import * as React from "react"

import { cn } from "@/lib/utils"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        ${quoteString(recipe.slots.root)},
        className
      )}
      {...props}
    />
  )
}

export { Label }
`
}
